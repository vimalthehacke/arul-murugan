import { InseminationRepo } from '../database/repository/AIRepo';
import { CowRepo } from '../database/repository/CowRepo';
import { NotificationService } from './NotificationService';
import { InseminationRecord } from '../database/types';

export const AIService = {
  async recordInsemination(record: InseminationRecord) {
    // 1. Save to Database
    const id = await InseminationRepo.add(record);
    
    // 2. Fetch Cow Info for notification
    const cow = await CowRepo.getById(record.cow_id);
    
    if (cow) {
      // 3. Schedule Smart Notifications
      const fullRecord = { ...record, id };
      
      // Calculate dates (should match Repo logic)
      const { pregnancy_check_date, expected_calving_date } = await InseminationRepo.getById(id) || {};
      
      if (pregnancy_check_date) {
        await NotificationService.schedulePDCheck(cow.name, pregnancy_check_date);
      }
      
      if (expected_calving_date) {
        await NotificationService.scheduleCalvingReminder(cow.name, expected_calving_date);
      }
    }
    
    return id;
  }
};
