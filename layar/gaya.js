import { StyleSheet } from 'react-native';
export const gaya = StyleSheet.create({
 layar: { flex: 1, backgroundColor: '#F1F5F9' },
 pengantar: { padding: 20, gap: 8 },
 daftar: { paddingHorizontal: 20, paddingBottom: 24, gap: 12 },
 detail: { padding: 20, gap: 16 },
 kartu: {
 backgroundColor: '#FFFFFF', borderColor: '#D7E1EE', borderWidth: 1,
 borderRadius: 14, padding: 16, gap: 8,
 },
 judul: { color: '#102139', fontSize: 26, fontWeight: '700' },
 judulKartu: { color: '#102139', fontSize: 18, fontWeight: '700' },
 teks: { color: '#3B4C60', fontSize: 15, lineHeight: 22 },
 label: { color: '#185C53', fontSize: 13, fontWeight: '700' },
 tautan: { color: '#135A9C', fontWeight: '700' },
 input: {
 marginTop: 4, padding: 12, borderWidth: 1, borderColor: '#BAC8D9',
 borderRadius: 10, backgroundColor: '#FFFFFF', color: '#102139',
 },
 ditekan: { backgroundColor: '#EAF4FF' },
 tombol: { 
  backgroundColor: '#2E7D32', 
  padding: 14, 
  borderRadius: 10, 
  alignItems: 'center' 
},
});
