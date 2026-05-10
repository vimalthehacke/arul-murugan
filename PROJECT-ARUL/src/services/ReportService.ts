import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import * as XLSX from 'xlsx';
import * as FileSystem from 'expo-file-system';
import { CowRepo } from '../database/repository/CowRepo';
import { InseminationRepo } from '../database/repository/AIRepo';

export const ReportService = {
  /**
   * Generates a premium PDF report for a specific cow's history.
   */
  async generateCowHistoryPDF(cowId: number) {
    const cow = await CowRepo.getById(cowId);
    const history = await InseminationRepo.getByCowId(cowId);
    
    if (!cow) return;

    const htmlContent = \`
      <!DOCTYPE html>
      <html>
        <head>
          <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no" />
          <style>
            body { font-family: 'Helvetica', 'Arial', sans-serif; padding: 40px; color: #0F172A; }
            .header { border-bottom: 2px solid #00E5FF; padding-bottom: 20px; margin-bottom: 30px; }
            .title { font-size: 28px; font-weight: bold; color: #0F172A; }
            .subtitle { font-size: 14px; color: #64748B; margin-top: 5px; }
            .cow-info { background: #F8FAFC; padding: 20px; border-radius: 12px; margin-bottom: 30px; }
            .grid { display: flex; flex-wrap: wrap; gap: 20px; }
            .grid-item { flex: 1; min-width: 150px; }
            .label { font-size: 10px; text-transform: uppercase; color: #94A3B8; font-weight: bold; }
            .value { font-size: 16px; font-weight: bold; margin-top: 2px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th { text-align: left; background: #0F172A; color: white; padding: 12px; font-size: 12px; }
            td { padding: 12px; border-bottom: 1px solid #E2E8F0; font-size: 12px; }
            .status-positive { color: #10B981; font-weight: bold; }
            .status-negative { color: #EF4444; font-weight: bold; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="title">Artificial Insemination Record</div>
            <div class="subtitle">Generated on \${new Date().toLocaleDateString()}</div>
          </div>

          <div class="cow-info">
            <div class="grid">
              <div class="grid-item">
                <div class="label">Cow Name</div>
                <div class="value">\${cow.name}</div>
              </div>
              <div class="grid-item">
                <div class="label">Tag Number</div>
                <div class="value">\${cow.tag_number}</div>
              </div>
              <div class="grid-item">
                <div class="label">Breed</div>
                <div class="value">\${cow.breed || 'N/A'}</div>
              </div>
              <div class="grid-item">
                <div class="label">Owner</div>
                <div class="value">\${cow.owner_name || 'N/A'}</div>
              </div>
            </div>
          </div>

          <h3>Attempt History</h3>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Bull ID</th>
                <th>Result</th>
                <th>Technician</th>
              </tr>
            </thead>
            <tbody>
              \${history.map(record => \`
                <tr>
                  <td>\${record.date}</td>
                  <td>\${record.bull_id || '-'}</td>
                  <td class="\${record.pregnancy_result === 'positive' ? 'status-positive' : 'status-negative'}">
                    \${record.pregnancy_result?.toUpperCase() || 'PENDING'}
                  </td>
                  <td>\${record.technician_name || 'N/A'}</td>
                </tr>
              \`).join('')}
            </tbody>
          </table>
        </body>
      </html>
    \`;

    const { uri } = await Print.printToFileAsync({ html: htmlContent });
    await Sharing.shareAsync(uri);
  },

  /**
   * Generates an Excel report of all cows.
   */
  async exportCowsExcel() {
    const cows = await CowRepo.getAll();
    
    const data = cows.map(c => ({
      'Name': c.name,
      'Tag Number': c.tag_number,
      'Breed': c.breed,
      'Village': c.village,
      'Owner': c.owner_name,
      'Phone': c.phone,
      'Created At': c.created_at
    }));

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Cows");

    const wbout = XLSX.write(wb, { type: 'base64', bookType: 'xlsx' });
    const uri = \`\${FileSystem.documentDirectory}cattle_report.xlsx\`;
    
    await FileSystem.writeAsStringAsync(uri, wbout, { encoding: FileSystem.EncodingType.Base64 });
    await Sharing.shareAsync(uri);
  }
};
