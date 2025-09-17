var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_LuasAreaPadiSawahPulauSumatera_1 = new ol.format.GeoJSON();
var features_LuasAreaPadiSawahPulauSumatera_1 = format_LuasAreaPadiSawahPulauSumatera_1.readFeatures(json_LuasAreaPadiSawahPulauSumatera_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LuasAreaPadiSawahPulauSumatera_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LuasAreaPadiSawahPulauSumatera_1.addFeatures(features_LuasAreaPadiSawahPulauSumatera_1);
var lyr_LuasAreaPadiSawahPulauSumatera_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LuasAreaPadiSawahPulauSumatera_1, 
                style: style_LuasAreaPadiSawahPulauSumatera_1,
                popuplayertitle: 'Luas Area Padi Sawah Pulau Sumatera',
                interactive: true,
    title: 'Luas Area Padi Sawah Pulau Sumatera<br />\
    <img src="styles/legend/LuasAreaPadiSawahPulauSumatera_1_0.png" /> Sangat Rendah<br />\
    <img src="styles/legend/LuasAreaPadiSawahPulauSumatera_1_1.png" /> Rendah<br />\
    <img src="styles/legend/LuasAreaPadiSawahPulauSumatera_1_2.png" /> Sedang<br />\
    <img src="styles/legend/LuasAreaPadiSawahPulauSumatera_1_3.png" /> Tinggi<br />\
    <img src="styles/legend/LuasAreaPadiSawahPulauSumatera_1_4.png" /> Sangat Tinggi<br />' });
var format_PotensiTanamanPanganPulauSumatera_2 = new ol.format.GeoJSON();
var features_PotensiTanamanPanganPulauSumatera_2 = format_PotensiTanamanPanganPulauSumatera_2.readFeatures(json_PotensiTanamanPanganPulauSumatera_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PotensiTanamanPanganPulauSumatera_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PotensiTanamanPanganPulauSumatera_2.addFeatures(features_PotensiTanamanPanganPulauSumatera_2);
var lyr_PotensiTanamanPanganPulauSumatera_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PotensiTanamanPanganPulauSumatera_2, 
                style: style_PotensiTanamanPanganPulauSumatera_2,
                popuplayertitle: 'Potensi Tanaman Pangan Pulau Sumatera',
                interactive: true,
    title: 'Potensi Tanaman Pangan Pulau Sumatera<br />\
    <img src="styles/legend/PotensiTanamanPanganPulauSumatera_2_0.png" /> 0.01 - 0.15<br />\
    <img src="styles/legend/PotensiTanamanPanganPulauSumatera_2_1.png" /> 0.15 - 0.32<br />\
    <img src="styles/legend/PotensiTanamanPanganPulauSumatera_2_2.png" /> 0.32 - 0.48<br />\
    <img src="styles/legend/PotensiTanamanPanganPulauSumatera_2_3.png" /> 0.48 - 0.65<br />\
    <img src="styles/legend/PotensiTanamanPanganPulauSumatera_2_4.png" /> 0.65 - 1<br />' });
var format_PotensiIrigasiPulauSumatera_3 = new ol.format.GeoJSON();
var features_PotensiIrigasiPulauSumatera_3 = format_PotensiIrigasiPulauSumatera_3.readFeatures(json_PotensiIrigasiPulauSumatera_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PotensiIrigasiPulauSumatera_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PotensiIrigasiPulauSumatera_3.addFeatures(features_PotensiIrigasiPulauSumatera_3);
var lyr_PotensiIrigasiPulauSumatera_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PotensiIrigasiPulauSumatera_3, 
                style: style_PotensiIrigasiPulauSumatera_3,
                popuplayertitle: 'Potensi Irigasi Pulau Sumatera',
                interactive: true,
    title: 'Potensi Irigasi Pulau Sumatera<br />\
    <img src="styles/legend/PotensiIrigasiPulauSumatera_3_0.png" /> 0 - 0.26<br />\
    <img src="styles/legend/PotensiIrigasiPulauSumatera_3_1.png" /> 0.26 - 0.46<br />\
    <img src="styles/legend/PotensiIrigasiPulauSumatera_3_2.png" /> 0.46 - 0.62<br />\
    <img src="styles/legend/PotensiIrigasiPulauSumatera_3_3.png" /> 0.62 - 0.79<br />\
    <img src="styles/legend/PotensiIrigasiPulauSumatera_3_4.png" /> 0.79 - 1<br />' });
var format_PotensiDigitalPulauSumatera_4 = new ol.format.GeoJSON();
var features_PotensiDigitalPulauSumatera_4 = format_PotensiDigitalPulauSumatera_4.readFeatures(json_PotensiDigitalPulauSumatera_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PotensiDigitalPulauSumatera_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PotensiDigitalPulauSumatera_4.addFeatures(features_PotensiDigitalPulauSumatera_4);
var lyr_PotensiDigitalPulauSumatera_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PotensiDigitalPulauSumatera_4, 
                style: style_PotensiDigitalPulauSumatera_4,
                popuplayertitle: 'Potensi Digital Pulau Sumatera',
                interactive: true,
    title: 'Potensi Digital Pulau Sumatera<br />\
    <img src="styles/legend/PotensiDigitalPulauSumatera_4_0.png" /> 0.2 - 0.37<br />\
    <img src="styles/legend/PotensiDigitalPulauSumatera_4_1.png" /> 0.37 - 0.54<br />\
    <img src="styles/legend/PotensiDigitalPulauSumatera_4_2.png" /> 0.54 - 0.67<br />\
    <img src="styles/legend/PotensiDigitalPulauSumatera_4_3.png" /> 0.67 - 0.82<br />\
    <img src="styles/legend/PotensiDigitalPulauSumatera_4_4.png" /> 0.82 - 1<br />' });
var format_PotensiEkonomiPulauSumatera_5 = new ol.format.GeoJSON();
var features_PotensiEkonomiPulauSumatera_5 = format_PotensiEkonomiPulauSumatera_5.readFeatures(json_PotensiEkonomiPulauSumatera_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PotensiEkonomiPulauSumatera_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PotensiEkonomiPulauSumatera_5.addFeatures(features_PotensiEkonomiPulauSumatera_5);
var lyr_PotensiEkonomiPulauSumatera_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PotensiEkonomiPulauSumatera_5, 
                style: style_PotensiEkonomiPulauSumatera_5,
                popuplayertitle: 'Potensi Ekonomi Pulau Sumatera',
                interactive: true,
    title: 'Potensi Ekonomi Pulau Sumatera<br />\
    <img src="styles/legend/PotensiEkonomiPulauSumatera_5_0.png" /> 0.021 - 0.082<br />\
    <img src="styles/legend/PotensiEkonomiPulauSumatera_5_1.png" /> 0.082 - 0.153<br />\
    <img src="styles/legend/PotensiEkonomiPulauSumatera_5_2.png" /> 0.153 - 0.276<br />\
    <img src="styles/legend/PotensiEkonomiPulauSumatera_5_3.png" /> 0.276 - 0.604<br />\
    <img src="styles/legend/PotensiEkonomiPulauSumatera_5_4.png" /> 0.604 - 1<br />' });
var format_KlasterPotensiPulauSumatera_6 = new ol.format.GeoJSON();
var features_KlasterPotensiPulauSumatera_6 = format_KlasterPotensiPulauSumatera_6.readFeatures(json_KlasterPotensiPulauSumatera_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KlasterPotensiPulauSumatera_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KlasterPotensiPulauSumatera_6.addFeatures(features_KlasterPotensiPulauSumatera_6);
var lyr_KlasterPotensiPulauSumatera_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KlasterPotensiPulauSumatera_6, 
                style: style_KlasterPotensiPulauSumatera_6,
                popuplayertitle: 'Klaster Potensi Pulau Sumatera',
                interactive: true,
    title: 'Klaster Potensi Pulau Sumatera<br />\
    <img src="styles/legend/KlasterPotensiPulauSumatera_6_0.png" /> Potensi Tanaman Pangan Sangat Tinggi, Ekonomi Rendah, Digital Sangat Tinggi, Irigasi Sangat Tinggi <br />\
    <img src="styles/legend/KlasterPotensiPulauSumatera_6_1.png" /> Potensi Tanaman Pangan Sangat Tinggi, Ekonomi Rendah, Digital Tinggi, Irigasi Tinggi <br />\
    <img src="styles/legend/KlasterPotensiPulauSumatera_6_2.png" /> Potensi Tanaman Pangan Rendah, Ekonomi Sangat Rendah, Digital Tinggi, Irigasi Tinggi <br />\
    <img src="styles/legend/KlasterPotensiPulauSumatera_6_3.png" /> Potensi Tanaman Pangan Rendah, Ekonomi Sangat Tinggi, Digital Sangat Tinggi, Irigasi Rendah <br />\
    <img src="styles/legend/KlasterPotensiPulauSumatera_6_4.png" /> Potensi Tanaman Pangan Sangat Rendah, Ekonomi Rendah, Digital Sangat Tinggi, Irigasi Rendah <br />' });
var format_BatasProvinsiPulauSumatera_7 = new ol.format.GeoJSON();
var features_BatasProvinsiPulauSumatera_7 = format_BatasProvinsiPulauSumatera_7.readFeatures(json_BatasProvinsiPulauSumatera_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasProvinsiPulauSumatera_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasProvinsiPulauSumatera_7.addFeatures(features_BatasProvinsiPulauSumatera_7);
var lyr_BatasProvinsiPulauSumatera_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasProvinsiPulauSumatera_7, 
                style: style_BatasProvinsiPulauSumatera_7,
                popuplayertitle: 'Batas Provinsi Pulau Sumatera',
                interactive: false,
                title: '<img src="styles/legend/BatasProvinsiPulauSumatera_7.png" /> Batas Provinsi Pulau Sumatera'
            });

lyr_OSMStandard_0.setVisible(true);lyr_LuasAreaPadiSawahPulauSumatera_1.setVisible(false);lyr_PotensiTanamanPanganPulauSumatera_2.setVisible(false);lyr_PotensiIrigasiPulauSumatera_3.setVisible(false);lyr_PotensiDigitalPulauSumatera_4.setVisible(false);lyr_PotensiEkonomiPulauSumatera_5.setVisible(false);lyr_KlasterPotensiPulauSumatera_6.setVisible(true);lyr_BatasProvinsiPulauSumatera_7.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_LuasAreaPadiSawahPulauSumatera_1,lyr_PotensiTanamanPanganPulauSumatera_2,lyr_PotensiIrigasiPulauSumatera_3,lyr_PotensiDigitalPulauSumatera_4,lyr_PotensiEkonomiPulauSumatera_5,lyr_KlasterPotensiPulauSumatera_6,lyr_BatasProvinsiPulauSumatera_7];
lyr_LuasAreaPadiSawahPulauSumatera_1.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'SRS_ID': 'SRS_ID', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKK': 'Kabupaten/Kota', 'WADMPR': 'Provinsi', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', '_sum': 'Luas Area Padi Sawas (meter persegi)', });
lyr_PotensiTanamanPanganPulauSumatera_2.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'FCODE': 'Feature Code', 'SRS_ID': 'Spatial Reference Spatial Identifier', 'KDPKAB': 'Kode PUM Kabupaten/Kota', 'KDPPUM': 'Kode PUM Provinsi', 'LUASWH': 'Luas Wilayah Menurut Peraturan (HA)', 'TIPADM': 'Tipe Administrasi', 'WADMKK': 'Kabupaten/ Kota', 'WADMPR': 'Propinsi', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', 'Jumlah RTUP Padi Sawah': 'Jumlah RTUP Padi Sawah', 'Jumlah RTUP Jagung': 'Jumlah RTUP Jagung', 'Jumlah RTUP Ubi Kayu': 'Jumlah RTUP Ubi Kayu', 'rasio RTUP Padi Sawah': 'rasio RTUP Padi Sawah', 'rasio RTUP Jagung': 'rasio RTUP Jagung', 'rasio RTUP Ubi Kayu': 'rasio RTUP Ubi Kayu', 'indeks': 'Indeks Potensi Tanaman Pangan', });
lyr_PotensiIrigasiPulauSumatera_3.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'FCODE': 'Feature Code', 'SRS_ID': 'Spatial Reference Spatial Identifier', 'KDPKAB': 'Kode PUM Kabupaten/Kota', 'KDPPUM': 'Kode PUM Provinsi', 'LUASWH': 'Luas Wilayah Menurut Peraturan (HA)', 'TIPADM': 'Tipe Administrasi', 'WADMKK': 'Kabupaten/ Kota', 'WADMPR': 'Propinsi', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', 'rasio sungai': 'Skor Keberadaan Sungai', 'rasio irigasi': 'Skor Keberadaan Irigasi', 'rasio dwb': 'Skor Keberadaan Danau/Waduk/Bendungan', 'indeks': 'Indeks Potensi Irigasi', });
lyr_PotensiDigitalPulauSumatera_4.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'FCODE': 'Feature Code', 'SRS_ID': 'Spatial Reference Spatial Identifier', 'KDPKAB': 'Kode PUM Kabupaten/Kota', 'KDPPUM': 'Kode PUM Provinsi', 'LUASWH': 'Luas Wilayah Menurut Peraturan (HA)', 'TIPADM': 'Tipe Administrasi', 'WADMKK': 'Kabupaten/ Kota', 'WADMPR': 'Propinsi', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', 'rasio BTS': 'Skor BTS', 'Rasio Sinyal': 'Skor Kekuatan Sinyal', 'Rasio Warnet': 'Skor Sarana Komunikasi', 'indeks': 'Indeks Potensi Digital', });
lyr_PotensiEkonomiPulauSumatera_5.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'FCODE': 'Feature Code', 'SRS_ID': 'Spatial Reference Spatial Identifier', 'KDPKAB': 'Kode PUM Kabupaten/Kota', 'KDPPUM': 'Kode PUM Provinsi', 'LUASWH': 'Luas Wilayah Menurut Peraturan (HA)', 'TIPADM': 'Tipe Administrasi', 'WADMKK': 'Kabupaten/ Kota', 'WADMPR': 'Propinsi', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', 'Total Sarana Perdagangan': 'Jumlah Sarana Perdagangan', 'Total Sarana Akomodasi': 'Jumlah Sarana Akomodasi', 'Total Lembaga Keuangan': 'Jumlah Lembaga Keuangan', 'indeks': 'Indeks Potensi Ekonomi', });
lyr_KlasterPotensiPulauSumatera_6.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Objek', 'FCODE': 'Feature Code', 'SRS_ID': 'Spatial Reference Spatial Identifier', 'KDPKAB': 'Kode PUM Kabupaten/Kota', 'KDPPUM': 'Kode PUM Provinsi', 'LUASWH': 'Luas Wilayah Menurut Peraturan (HA)', 'TIPADM': 'Tipe Administrasi', 'WADMKK': 'Kabupaten/ Kota', 'WADMPR': 'Propinsi', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', 'Digital_indeks': 'Indeks Potensi Digital', 'Ekonomi_indeks': 'Indeks Potensi Ekonomi', 'Irigasi_indeks': 'Indeks Potensi Irigasi', 'Tanaman Pangan_indeks': 'Indeks Potensi Tanaman Pangan', 'class': 'Klaster', 'dist_': 'dist_', });
lyr_BatasProvinsiPulauSumatera_7.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'SRS_ID': 'SRS_ID', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', });
lyr_LuasAreaPadiSawahPulauSumatera_1.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'Range', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', '_sum': 'TextEdit', });
lyr_PotensiTanamanPanganPulauSumatera_2.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'Range', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Jumlah RTUP Padi Sawah': 'Range', 'Jumlah RTUP Jagung': 'Range', 'Jumlah RTUP Ubi Kayu': 'Range', 'rasio RTUP Padi Sawah': 'TextEdit', 'rasio RTUP Jagung': 'TextEdit', 'rasio RTUP Ubi Kayu': 'TextEdit', 'indeks': 'TextEdit', });
lyr_PotensiIrigasiPulauSumatera_3.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'Range', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'rasio sungai': 'TextEdit', 'rasio irigasi': 'TextEdit', 'rasio dwb': 'TextEdit', 'indeks': 'TextEdit', });
lyr_PotensiDigitalPulauSumatera_4.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'Range', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'rasio BTS': 'TextEdit', 'Rasio Sinyal': 'TextEdit', 'Rasio Warnet': 'TextEdit', 'indeks': 'TextEdit', });
lyr_PotensiEkonomiPulauSumatera_5.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'Range', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Total Sarana Perdagangan': 'Range', 'Total Sarana Akomodasi': 'Range', 'Total Lembaga Keuangan': 'Range', 'indeks': 'TextEdit', });
lyr_KlasterPotensiPulauSumatera_6.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'Range', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Digital_indeks': 'TextEdit', 'Ekonomi_indeks': 'TextEdit', 'Irigasi_indeks': 'TextEdit', 'Tanaman Pangan_indeks': 'TextEdit', 'class': 'Range', 'dist_': 'TextEdit', });
lyr_BatasProvinsiPulauSumatera_7.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'Range', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_LuasAreaPadiSawahPulauSumatera_1.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'NAMOBJ': 'hidden field', 'FCODE': 'hidden field', 'SRS_ID': 'hidden field', 'KDPKAB': 'hidden field', 'KDPPUM': 'hidden field', 'LUASWH': 'hidden field', 'TIPADM': 'hidden field', 'WADMKK': 'inline label - visible with data', 'WADMPR': 'inline label - visible with data', 'SHAPE_Length': 'hidden field', 'SHAPE_Area': 'hidden field', '_sum': 'inline label - visible with data', });
lyr_PotensiTanamanPanganPulauSumatera_2.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'NAMOBJ': 'hidden field', 'FCODE': 'hidden field', 'SRS_ID': 'hidden field', 'KDPKAB': 'hidden field', 'KDPPUM': 'hidden field', 'LUASWH': 'hidden field', 'TIPADM': 'hidden field', 'WADMKK': 'inline label - visible with data', 'WADMPR': 'inline label - visible with data', 'SHAPE_Length': 'hidden field', 'SHAPE_Area': 'hidden field', 'Jumlah RTUP Padi Sawah': 'inline label - visible with data', 'Jumlah RTUP Jagung': 'inline label - visible with data', 'Jumlah RTUP Ubi Kayu': 'inline label - visible with data', 'rasio RTUP Padi Sawah': 'hidden field', 'rasio RTUP Jagung': 'hidden field', 'rasio RTUP Ubi Kayu': 'hidden field', 'indeks': 'inline label - visible with data', });
lyr_PotensiIrigasiPulauSumatera_3.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'NAMOBJ': 'hidden field', 'FCODE': 'hidden field', 'SRS_ID': 'hidden field', 'KDPKAB': 'hidden field', 'KDPPUM': 'hidden field', 'LUASWH': 'hidden field', 'TIPADM': 'hidden field', 'WADMKK': 'inline label - visible with data', 'WADMPR': 'inline label - visible with data', 'SHAPE_Length': 'hidden field', 'SHAPE_Area': 'hidden field', 'rasio sungai': 'inline label - visible with data', 'rasio irigasi': 'inline label - visible with data', 'rasio dwb': 'inline label - visible with data', 'indeks': 'inline label - visible with data', });
lyr_PotensiDigitalPulauSumatera_4.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'NAMOBJ': 'hidden field', 'FCODE': 'hidden field', 'SRS_ID': 'hidden field', 'KDPKAB': 'hidden field', 'KDPPUM': 'hidden field', 'LUASWH': 'hidden field', 'TIPADM': 'hidden field', 'WADMKK': 'inline label - visible with data', 'WADMPR': 'inline label - visible with data', 'SHAPE_Length': 'hidden field', 'SHAPE_Area': 'hidden field', 'rasio BTS': 'inline label - visible with data', 'Rasio Sinyal': 'inline label - visible with data', 'Rasio Warnet': 'inline label - visible with data', 'indeks': 'inline label - visible with data', });
lyr_PotensiEkonomiPulauSumatera_5.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'NAMOBJ': 'hidden field', 'FCODE': 'hidden field', 'SRS_ID': 'hidden field', 'KDPKAB': 'hidden field', 'KDPPUM': 'hidden field', 'LUASWH': 'hidden field', 'TIPADM': 'hidden field', 'WADMKK': 'inline label - visible with data', 'WADMPR': 'inline label - visible with data', 'SHAPE_Length': 'hidden field', 'SHAPE_Area': 'hidden field', 'Total Sarana Perdagangan': 'inline label - visible with data', 'Total Sarana Akomodasi': 'inline label - visible with data', 'Total Lembaga Keuangan': 'inline label - visible with data', 'indeks': 'inline label - visible with data', });
lyr_KlasterPotensiPulauSumatera_6.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'NAMOBJ': 'hidden field', 'FCODE': 'hidden field', 'SRS_ID': 'hidden field', 'KDPKAB': 'hidden field', 'KDPPUM': 'hidden field', 'LUASWH': 'hidden field', 'TIPADM': 'hidden field', 'WADMKK': 'inline label - visible with data', 'WADMPR': 'inline label - visible with data', 'SHAPE_Length': 'hidden field', 'SHAPE_Area': 'hidden field', 'Digital_indeks': 'inline label - visible with data', 'Ekonomi_indeks': 'inline label - visible with data', 'Irigasi_indeks': 'inline label - visible with data', 'Tanaman Pangan_indeks': 'inline label - visible with data', 'class': 'inline label - visible with data', 'dist_': 'hidden field', });
lyr_BatasProvinsiPulauSumatera_7.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'SRS_ID': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'SHAPE_Length': 'no label', 'SHAPE_Area': 'no label', });
lyr_BatasProvinsiPulauSumatera_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});