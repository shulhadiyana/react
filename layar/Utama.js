import { useState } from 'react';
import { FlatList, Pressable, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { daftarBuku } from '../data/buku';
import { gaya } from './gaya';
function KartuBuku({ buku, onBuka }) {
 return (
 <Pressable accessibilityRole="button"
 accessibilityLabel={`Buka detail ${buku.judul}`}
 style={({ pressed }) => [gaya.kartu, pressed && gaya.ditekan]}
 onPress={onBuka}>
 <Text style={gaya.label}>{buku.kategori}</Text>
 <Text style={gaya.judulKartu}>{buku.judul}</Text>
 <Text style={gaya.teks}>{buku.penulis} | {buku.tahun}</Text>
 <Text style={gaya.tautan}>Lihat detail</Text>
 </Pressable>
 );
}
export default function Utama({ navigation }) {
 const [kataKunci, setKataKunci] = useState('');
 const cari = kataKunci.trim().toLowerCase();
 const hasil = daftarBuku.filter((buku) =>
 buku.judul.toLowerCase().includes(cari) ||
 buku.penulis.toLowerCase().includes(cari) ||
 buku.deskripsi.toLowerCase().includes(cari)
 );
 return (
 <SafeAreaView style={gaya.layar} edges={['left', 'right', 'bottom']}>
 <View style={gaya.pengantar}>
 <Text style={gaya.judul}>Daftar Buku</Text>
 <Text style={gaya.teks}>Pilih satu buku untuk membaca detailnya.</Text>
 <TextInput style={gaya.input} placeholder="Cari judul buku..."
 placeholderTextColor="#526478" accessibilityLabel="Cari judul buku"
 value={kataKunci} onChangeText={setKataKunci} autoCapitalize="none" />
 </View>
 <FlatList
 contentContainerStyle={gaya.daftar}
 data={hasil}
 keyExtractor={(buku) => buku.id}
 renderItem={({ item }) => (
 <KartuBuku buku={item}
 onBuka={() => navigation.navigate('Detail', { bukuId: item.id })} />
 )}
 keyboardShouldPersistTaps="handled"
 ListEmptyComponent={<Text style={gaya.teks}>Buku tidak ditemukan.</Text>}
 />
 </SafeAreaView>
 );
}