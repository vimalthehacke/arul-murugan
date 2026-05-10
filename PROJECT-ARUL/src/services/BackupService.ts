import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import * as DocumentPicker from 'expo-document-picker';
import { Alert } from 'react-native';

const DB_NAME = 'artificial_insemination_v1.db';
const SQLITE_DIR = \`\${FileSystem.documentDirectory}SQLite/\`;
const BACKUP_DIR = \`\${FileSystem.documentDirectory}Backups/\`;

export const BackupService = {
  async ensureDirs() {
    const backupDirInfo = await FileSystem.getInfoAsync(BACKUP_DIR);
    if (!backupDirInfo.exists) {
      await FileSystem.makeDirectoryAsync(BACKUP_DIR, { intermediates: true });
    }
  },

  /**
   * Creates a full binary backup of the SQLite database file.
   */
  async createFullBackup() {
    await this.ensureDirs();
    const dbPath = \`\${SQLITE_DIR}\${DB_NAME}\`;
    const timestamp = new Date().getTime();
    const backupName = \`backup_\${timestamp}.db\`;
    const backupPath = \`\${BACKUP_DIR}\${backupName}\`;

    const dbInfo = await FileSystem.getInfoAsync(dbPath);
    if (!dbInfo.exists) {
      throw new Error("Source database not found");
    }

    await FileSystem.copyAsync({
      from: dbPath,
      to: backupPath
    });

    return { name: backupName, uri: backupPath };
  },

  /**
   * Imports a .db file and replaces the current database.
   * WARNING: This overrides current data.
   */
  async restoreFromPicker() {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/octet-stream', // DB files
        copyToCacheDirectory: true
      });

      if (result.canceled) return false;

      const selectedFile = result.assets[0];
      
      Alert.alert(
        "Restore Backup",
        "This will replace all your current data with the selected backup. This action cannot be undone.",
        [
          { text: "Cancel", style: "cancel" },
          { 
            text: "Restore", 
            style: "destructive",
            onPress: async () => {
              const dbPath = \`\${SQLITE_DIR}\${DB_NAME}\`;
              await FileSystem.copyAsync({
                from: selectedFile.uri,
                to: dbPath
              });
              Alert.alert("Success", "Database restored. Please restart the app.");
            }
          }
        ]
      );
      return true;
    } catch (e) {
      console.error(e);
      return false;
    }
  },

  async getBackups() {
    await this.ensureDirs();
    const files = await FileSystem.readDirectoryAsync(BACKUP_DIR);
    return files.filter(f => f.endsWith('.db')).sort().reverse();
  },

  async shareBackup(fileName: string) {
    const path = \`\${BACKUP_DIR}\${fileName}\`;
    await Sharing.shareAsync(path);
  },

  async deleteBackup(fileName: string) {
    const path = \`\${BACKUP_DIR}\${fileName}\`;
    await FileSystem.deleteAsync(path);
  }
};
