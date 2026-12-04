var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_JalanProvinsi_1 = new ol.format.GeoJSON();
var features_JalanProvinsi_1 = format_JalanProvinsi_1.readFeatures(json_JalanProvinsi_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanProvinsi_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanProvinsi_1.addFeatures(features_JalanProvinsi_1);
var lyr_JalanProvinsi_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanProvinsi_1, 
                style: style_JalanProvinsi_1,
                popuplayertitle: 'Jalan Provinsi',
                interactive: true,
    title: 'Jalan Provinsi<br />\
    <img src="styles/legend/JalanProvinsi_1_0.png" /> Jalan Pansela<br />\
    <img src="styles/legend/JalanProvinsi_1_1.png" /> Jalan Nasional<br />\
    <img src="styles/legend/JalanProvinsi_1_2.png" /> Jalan Provinsi<br />' });
var format_BatasKabupaten_2 = new ol.format.GeoJSON();
var features_BatasKabupaten_2 = format_BatasKabupaten_2.readFeatures(json_BatasKabupaten_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKabupaten_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKabupaten_2.addFeatures(features_BatasKabupaten_2);
var lyr_BatasKabupaten_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKabupaten_2, 
                style: style_BatasKabupaten_2,
                popuplayertitle: 'Batas Kabupaten',
                interactive: false,
                title: '<img src="styles/legend/BatasKabupaten_2.png" /> Batas Kabupaten'
            });
var format_BatasProvinsi_3 = new ol.format.GeoJSON();
var features_BatasProvinsi_3 = format_BatasProvinsi_3.readFeatures(json_BatasProvinsi_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasProvinsi_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasProvinsi_3.addFeatures(features_BatasProvinsi_3);
var lyr_BatasProvinsi_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasProvinsi_3, 
                style: style_BatasProvinsi_3,
                popuplayertitle: 'Batas Provinsi',
                interactive: false,
                title: '<img src="styles/legend/BatasProvinsi_3.png" /> Batas Provinsi'
            });
var format_JembatanProvinsi_4 = new ol.format.GeoJSON();
var features_JembatanProvinsi_4 = format_JembatanProvinsi_4.readFeatures(json_JembatanProvinsi_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JembatanProvinsi_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JembatanProvinsi_4.addFeatures(features_JembatanProvinsi_4);
var lyr_JembatanProvinsi_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JembatanProvinsi_4, 
                style: style_JembatanProvinsi_4,
                popuplayertitle: 'Jembatan Provinsi',
                interactive: true,
    title: 'Jembatan Provinsi<br />\
    <img src="styles/legend/JembatanProvinsi_4_0.png" /> Jembatan<br />' });
var format_CBR_5 = new ol.format.GeoJSON();
var features_CBR_5 = format_CBR_5.readFeatures(json_CBR_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CBR_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CBR_5.addFeatures(features_CBR_5);
var lyr_CBR_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CBR_5, 
                style: style_CBR_5,
                popuplayertitle: 'CBR',
                interactive: true,
    title: 'CBR<br />\
    <img src="styles/legend/CBR_5_0.png" /> 0 - 2,5<br />\
    <img src="styles/legend/CBR_5_1.png" /> 2,51 - 3<br />\
    <img src="styles/legend/CBR_5_2.png" /> 3,1 - 4<br />\
    <img src="styles/legend/CBR_5_3.png" /> 4,1 - 5<br />\
    <img src="styles/legend/CBR_5_4.png" /> >5<br />' });
var format_CBR20212012_6 = new ol.format.GeoJSON();
var features_CBR20212012_6 = format_CBR20212012_6.readFeatures(json_CBR20212012_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CBR20212012_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CBR20212012_6.addFeatures(features_CBR20212012_6);
var lyr_CBR20212012_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CBR20212012_6, 
                style: style_CBR20212012_6,
                popuplayertitle: 'CBR 2021-2012',
                interactive: true,
    title: 'CBR 2021-2012<br />\
    <img src="styles/legend/CBR20212012_6_0.png" /> 0 - 2,5<br />\
    <img src="styles/legend/CBR20212012_6_1.png" /> 2,51 - 3<br />\
    <img src="styles/legend/CBR20212012_6_2.png" /> 3,1 - 4<br />\
    <img src="styles/legend/CBR20212012_6_3.png" /> 4,1 - 5<br />\
    <img src="styles/legend/CBR20212012_6_4.png" /> >5<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_JalanProvinsi_1.setVisible(true);lyr_BatasKabupaten_2.setVisible(true);lyr_BatasProvinsi_3.setVisible(true);lyr_JembatanProvinsi_4.setVisible(false);lyr_CBR_5.setVisible(true);lyr_CBR20212012_6.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_JalanProvinsi_1,lyr_BatasKabupaten_2,lyr_BatasProvinsi_3,lyr_JembatanProvinsi_4,lyr_CBR_5,lyr_CBR20212012_6];
lyr_JalanProvinsi_1.set('fieldAliases', {'OID_': 'OID_', 'Name': 'Name', 'FolderPath': 'FolderPath', 'SymbolID': 'SymbolID', 'AltMode': 'AltMode', 'Base': 'Base', 'Clamped': 'Clamped', 'Extruded': 'Extruded', 'Snippet': 'Snippet', 'Info': 'Info', 'Shape_Leng': 'Shape_Leng', });
lyr_BatasKabupaten_2.set('fieldAliases', {'LEFT_FID': 'LEFT_FID', 'RIGHT_FID': 'RIGHT_FID', });
lyr_BatasProvinsi_3.set('fieldAliases', {'LEFT_FID': 'LEFT_FID', 'RIGHT_FID': 'RIGHT_FID', });
lyr_JembatanProvinsi_4.set('fieldAliases', {'OID_': 'OID_', 'Name': 'Name', 'FolderPath': 'FolderPath', 'SymbolID': 'SymbolID', 'AltMode': 'AltMode', 'Base': 'Base', 'Snippet': 'Snippet', 'Info': 'Info', 'HasLabel': 'HasLabel', 'LabelID': 'LabelID', });
lyr_CBR_5.set('fieldAliases', {'fid': 'fid', 'Id': 'Id', 'Nama_Ruas': 'Nama_Ruas', 'KM': 'KM', 'Sisi': 'Sisi', '0_1': '0_1', '0_2': '0_2', '0_1_s': '0_1_s', '0_2_s': '0_2_s', 'water_cont': 'water_cont', 'γd': 'γd', 'Tahun': 'Tahun', 'CBR_Trkcil': 'CBR_Trkcil', });
lyr_CBR20212012_6.set('fieldAliases', {'fid': 'fid', 'OID_': 'OID_', 'Nomor': 'Nomor', 'Field1': 'Field1', 'Tahun': 'Tahun', 'Field3': 'Field3', 'Pemohon': 'Pemohon', 'Nama Ruas': 'Nama Ruas', 'KM': 'KM', 'Sisi': 'Sisi', '0,1': '0,1', '0,2': '0,2', 'Field10': 'Field10', 'Field11': 'Field11', 'Kadar Air': 'Kadar Air', 'yd': 'yd', '0_1S': '0_1S', '0_2S': '0_2S', 'CBR_Trkcil': 'CBR_Trkcil', });
lyr_JalanProvinsi_1.set('fieldImages', {'OID_': '', 'Name': '', 'FolderPath': '', 'SymbolID': '', 'AltMode': '', 'Base': '', 'Clamped': '', 'Extruded': '', 'Snippet': '', 'Info': '', 'Shape_Leng': '', });
lyr_BatasKabupaten_2.set('fieldImages', {'LEFT_FID': '', 'RIGHT_FID': '', });
lyr_BatasProvinsi_3.set('fieldImages', {'LEFT_FID': '', 'RIGHT_FID': '', });
lyr_JembatanProvinsi_4.set('fieldImages', {'OID_': '', 'Name': '', 'FolderPath': '', 'SymbolID': '', 'AltMode': '', 'Base': '', 'Snippet': '', 'Info': '', 'HasLabel': '', 'LabelID': '', });
lyr_CBR_5.set('fieldImages', {'fid': 'TextEdit', 'Id': 'Range', 'Nama_Ruas': 'TextEdit', 'KM': 'TextEdit', 'Sisi': 'TextEdit', '0_1': 'TextEdit', '0_2': 'TextEdit', '0_1_s': 'TextEdit', '0_2_s': 'TextEdit', 'water_cont': 'TextEdit', 'γd': 'TextEdit', 'Tahun': 'TextEdit', 'CBR_Trkcil': 'TextEdit', });
lyr_CBR20212012_6.set('fieldImages', {'fid': 'TextEdit', 'OID_': 'TextEdit', 'Nomor': 'TextEdit', 'Field1': 'TextEdit', 'Tahun': 'TextEdit', 'Field3': 'TextEdit', 'Pemohon': 'TextEdit', 'Nama Ruas': 'TextEdit', 'KM': 'TextEdit', 'Sisi': 'TextEdit', '0,1': 'TextEdit', '0,2': 'TextEdit', 'Field10': 'TextEdit', 'Field11': 'TextEdit', 'Kadar Air': 'TextEdit', 'yd': 'TextEdit', '0_1S': 'TextEdit', '0_2S': 'TextEdit', 'CBR_Trkcil': 'TextEdit', });
lyr_JalanProvinsi_1.set('fieldLabels', {'OID_': 'hidden field', 'Name': 'hidden field', 'FolderPath': 'hidden field', 'SymbolID': 'hidden field', 'AltMode': 'hidden field', 'Base': 'hidden field', 'Clamped': 'hidden field', 'Extruded': 'hidden field', 'Snippet': 'hidden field', 'Info': 'header label - always visible', 'Shape_Leng': 'hidden field', });
lyr_BatasKabupaten_2.set('fieldLabels', {'LEFT_FID': 'no label', 'RIGHT_FID': 'no label', });
lyr_BatasProvinsi_3.set('fieldLabels', {'LEFT_FID': 'no label', 'RIGHT_FID': 'no label', });
lyr_JembatanProvinsi_4.set('fieldLabels', {'OID_': 'hidden field', 'Name': 'hidden field', 'FolderPath': 'hidden field', 'SymbolID': 'hidden field', 'AltMode': 'hidden field', 'Base': 'hidden field', 'Snippet': 'hidden field', 'Info': 'header label - always visible', 'HasLabel': 'hidden field', 'LabelID': 'hidden field', });
lyr_CBR_5.set('fieldLabels', {'fid': 'hidden field', 'Id': 'header label - always visible', 'Nama_Ruas': 'header label - always visible', 'KM': 'inline label - always visible', 'Sisi': 'inline label - always visible', '0_1': 'inline label - always visible', '0_2': 'inline label - always visible', '0_1_s': 'inline label - always visible', '0_2_s': 'inline label - always visible', 'water_cont': 'inline label - always visible', 'γd': 'inline label - always visible', 'Tahun': 'inline label - always visible', 'CBR_Trkcil': 'hidden field', });
lyr_CBR20212012_6.set('fieldLabels', {'fid': 'hidden field', 'OID_': 'hidden field', 'Nomor': 'header label - always visible', 'Field1': 'hidden field', 'Tahun': 'inline label - always visible', 'Field3': 'hidden field', 'Pemohon': 'header label - always visible', 'Nama Ruas': 'header label - always visible', 'KM': 'hidden field', 'Sisi': 'inline label - always visible', '0,1': 'inline label - always visible', '0,2': 'inline label - always visible', 'Field10': 'hidden field', 'Field11': 'hidden field', 'Kadar Air': 'inline label - always visible', 'yd': 'inline label - always visible', '0_1S': 'inline label - always visible', '0_2S': 'inline label - always visible', 'CBR_Trkcil': 'hidden field', });
lyr_CBR20212012_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});