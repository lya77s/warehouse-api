import { ContainersRepository } from "../repositories/containers.repository";
import { ZonesRepository } from "../repositories/zones.repository";

export class ContainersService {
  static async listContainers() {
    return ContainersRepository.findAll();
  }

  static async createContainer(data: {
    number: string;
    type: string;
    status?: string;
    zoneId?: number | null;
  }) {
    const status = data.status ?? "arrived";

    if (data.zoneId) {
      const zone = await ZonesRepository.findById(data.zoneId);
      if (!zone) throw new Error("Zone not found");

      if (zone.current_load + 1 > zone.capacity) {
        throw new Error("Zone Overloaded");
      }
    }

    const container = await ContainersRepository.create({
      number: data.number,
      type: data.type,
      status,
      zoneId: data.zoneId ?? null,
    });
    if (data.zoneId) {
      const zone = await ZonesRepository.findById(data.zoneId);
      await ZonesRepository.updateLoad(zone!.id, zone!.current_load + 1);
    }

    return container;
  }

  static async updateStatus(id: number, newStatus: string) {
    const container = await ContainersRepository.findById(id);

    if (!container) {
      throw new Error("Container not found");
    }

    const shippedStates = ["shipped", "dispatched", "out"];

    if (shippedStates.includes(newStatus.toLowerCase())) {
      if (container.zoneId) {
        const zone = await ZonesRepository.findById(container.zoneId);
        if (zone) {
          await ZonesRepository.updateLoad(zone.id, zone.current_load - 1);
        }
      }

      return ContainersRepository.update(id, {
        status: newStatus,
        zoneId: null,
      });
    }

    return ContainersRepository.update(id, { status: newStatus });
  }
}
