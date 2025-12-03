import { ZonesRepository } from "../repositories/zones.repository";

export class ZonesService {
  static async listZones() {
    return ZonesRepository.findAll();
  }

  static async createZone(data: { name: string; capacity: number; type: string }) {
    return ZonesRepository.create(data);
  }
}
