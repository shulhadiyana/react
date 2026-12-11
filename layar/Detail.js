import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { daftarBuku } from '../data/buku';
import { gaya } from './gaya';
export default function Detail({ navigation, route }) {
 const bukuId = route.params?.bukuId;
 const buku = daftarBuku.find((item) => item.id === bukuId);
 return (
 <SafeAreaView style={gaya.layar} edges={['left', 'right', 'bottom']}>
 <ScrollView contentContainerStyle={gaya.detail}>
 {buku ? (
 <View style={gaya.kartu}>
 <Text style={gaya.label}>{buku.kategori} | {buku.id}</Text>
 <Text style={gaya.judul}>{buku.judul}</Text>
 <Text style={gaya.teks}>Penulis: {buku.penulis}</Text>
 <Text style={gaya.teks}>Tahun: {buku.tahun}</Text>
 <Text style={gaya.judulKartu}>Ringkasan</Text>
 <Text style={gaya.teks}>{buku.deskripsi}</Text>
 </View>
 ) : (
 <Text style={gaya.judulKartu}>Data buku tidak ditemukan.</Text>
 )}
 <Pressable accessibilityRole="button"
 style={({ pressed }) => [gaya.tombol, pressed && gaya.redup]}
 onPress={() => navigation.navigate('Utama')}>
 <Text style={gaya.teksTombol}>Kembali ke beranda</Text>
 </Pressable>
 </ScrollView>
 </SafeAreaView>
 );
}
