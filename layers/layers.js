var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_TutupanLahan2_1 = new ol.format.GeoJSON();
var features_TutupanLahan2_1 = format_TutupanLahan2_1.readFeatures(json_TutupanLahan2_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TutupanLahan2_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TutupanLahan2_1.addFeatures(features_TutupanLahan2_1);
var lyr_TutupanLahan2_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TutupanLahan2_1, 
                style: style_TutupanLahan2_1,
                popuplayertitle: 'TutupanLahan2',
                interactive: true,
    title: 'TutupanLahan2<br />\
    <img src="styles/legend/TutupanLahan2_1_0.png" /> <br />\
    <img src="styles/legend/TutupanLahan2_1_1.png" /> Hutan<br />\
    <img src="styles/legend/TutupanLahan2_1_2.png" /> Hutan Rawa<br />\
    <img src="styles/legend/TutupanLahan2_1_3.png" /> Kebun<br />\
    <img src="styles/legend/TutupanLahan2_1_4.png" /> Ladang<br />\
    <img src="styles/legend/TutupanLahan2_1_5.png" /> Pasir<br />\
    <img src="styles/legend/TutupanLahan2_1_6.png" /> Permukiman<br />\
    <img src="styles/legend/TutupanLahan2_1_7.png" /> Sawah<br />\
    <img src="styles/legend/TutupanLahan2_1_8.png" /> Sawah Tadah Hujan<br />\
    <img src="styles/legend/TutupanLahan2_1_9.png" /> Sungai<br />\
    <img src="styles/legend/TutupanLahan2_1_10.png" /> Tanah Kosong<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_TutupanLahan2_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_TutupanLahan2_1];
lyr_TutupanLahan2_1.set('fieldAliases', {'id': 'id', 'Ttpn_Lahan': 'Ttpn_Lahan', 'Nilai_CP': 'Nilai_CP', });
lyr_TutupanLahan2_1.set('fieldImages', {'id': 'TextEdit', 'Ttpn_Lahan': 'TextEdit', 'Nilai_CP': 'TextEdit', });
lyr_TutupanLahan2_1.set('fieldLabels', {'id': 'no label', 'Ttpn_Lahan': 'inline label - always visible', 'Nilai_CP': 'no label', });
lyr_TutupanLahan2_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});