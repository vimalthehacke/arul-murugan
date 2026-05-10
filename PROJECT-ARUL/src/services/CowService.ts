import { CowRepo, Cow } from '../database/repository/CowRepo';

export const CowService = {
  async registerNewCow(cow: Cow) {
    // Business logic like validation can go here
    if (!cow.tag_number) throw new Error("Tag number is required");
    return await CowRepo.add(cow);
  },

  async getHerdList() {
    return await CowRepo.getAll();
  }
};
