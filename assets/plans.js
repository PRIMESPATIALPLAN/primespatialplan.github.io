/* Prime Spatial Plan — ready-made house plans ("Бэлэн зураг").
   To add a plan: copy one entry, give it a new slug, put its images in images/plans/<slug>/
   and list them under `images` (gallery) and `sheets` (floor plans). Room geometry (in metres)
   drives the specs and lets visitors open the plan in the online drawing tool.
   Prices: set a number in ₮ (e.g. 1500000) or leave null to show "price on request". */
window.PSP_PLAN_OPTIONS = {
  currency: '₮',
  packages: [
    {id:'pdf',  mn:'Ажлын зураг, PDF',              en:'Working drawings, PDF',            dmn:'1 барилга барих эрхтэй', den:'Licence to build once', price:null},
    {id:'print',mn:'PDF + хэвлэмэл 3 хувь',          en:'PDF + 3 printed sets',             dmn:'Барилгын ажилд шууд ашиглана', den:'Ready to use on site', price:null, best:true},
    {id:'cad',  mn:'PDF + DWG эх файл',             en:'PDF + DWG source files',           dmn:'Өөрчлөлт хийх, олон удаа барих', den:'Edit and build more than once', price:null}
  ],
  mirror: {mn:'Толин тусгал хувилбар', en:'Mirrored version', price:null},
  foundations: [
    {id:'strip', mn:'Туузан суурь', en:'Strip footing', price:0},
    {id:'slab',  mn:'Хавтан суурь', en:'Raft slab',     price:null},
    {id:'pile',  mn:'Баганан суурь', en:'Pile / pad',    price:null}
  ],
  addons: [
    {id:'struct', mn:'Бүтээцийн тооцоо',                 en:'Structural calculations',          price:null},
    {id:'mep',    mn:'Инженерийн сүлжээ (ус, дулаан, цахилгаан)', en:'MEP: water, heating, electrical', price:null},
    {id:'boq',    mn:'Материалын тооцоо (төсөв)',         en:'Bill of quantities',               price:null},
    {id:'render', mn:'Өнгөт 3D дүрслэл',                  en:'Colour 3D renders',                price:null}
  ]
};

(function(){
  function R(t, x, y, w, h, mn, en){ return {type:t, x:x, y:y, w:w, h:h, label:mn ? {mn:mn, en:en} : null}; }
  /* "Монгол орны нөхцөлд зориулсан 5 хаусны дизайн" — the studio's concept collection (renders and plans from the presentation sheet) */
  function C(slug, code, en, mn, ld, area, rooms, baths, tags){ var d = 'images/plans/' + slug + '/';
    return {slug:slug, code:code, concept:true, wide:true, title:{mn:en + ' — ' + mn.t, en:en}, lead:{mn:ld.mn, en:ld.en}, spec:{area:area, rooms:rooms, baths:baths, floors:1}, tags:tags,
      note:{mn:'Концепц дизайн: рэндэр болон план нь санааг харуулна. Ажлын зургийг таны газар, хүсэлтэд тохируулж, норм дүрмийн дагуу боловсруулна.', en:'Concept design: the renders and plan show the idea. Working drawings are prepared for your plot and brief and checked against building codes.'},
      images:[{src:d + 'day.jpg', b:{mn:'Өдөр —', en:'Day —'}, cap:{mn:'Гадна төрх', en:'Exterior'}}, {src:d + 'night.jpg', b:{mn:'Орой —', en:'Evening —'}, cap:{mn:'Гадна төрх, гэрэлтүүлэгтэй', en:'Exterior, lit'}}, {src:d + 'plan.png', b:{mn:'План —', en:'Plan —'}, cap:{mn:'Давхрын план', en:'Floor plan'}}],
      sheets:[{src:d + 'plan.png', cap:{mn:'Давхрын план', en:'Floor plan'}}]}; }
  var CONCEPTS = [
    C('skyline', 'PSP-SKY-120', 'Skyline House', {t:'минимал хаус'}, {mn:'Орчин үеийн минимал хэв маягтай, өндөр таазтай хаус.', en:'A modern, minimal house with high ceilings.'}, 120, 3, 2, ['modern', 'minimal', 'highCeiling', 'bigGlass']),
    C('family', 'PSP-FAM-140', 'Family House', {t:'гэр бүлийн хаус'}, {mn:'Гэр бүлд зориулсан, дулаан уур амьсгалтай хаус.', en:'A warm, welcoming house designed for a family.'}, 140, 4, 2, ['family', 'bigGlass']),
    C('nature', 'PSP-NAT-160', 'Nature House', {t:'модон элементтэй хаус'}, {mn:'Байгальтай уялдсан, модон элементтэй хаус.', en:'A house in tune with nature, with timber details.'}, 160, 4, 3, ['nature', 'wood', 'bigGlass']),
    C('villa', 'PSP-VIL-180', 'Modern Villa', {t:'орчин үеийн вилла'}, {mn:'Тансаг, орчин үеийн стильтэй хаус.', en:'A premium house in a contemporary style.'}, 180, 4, 3, ['villa', 'modern', 'bigGlass']),
    C('compact', 'PSP-CMP-100', 'Compact House', {t:'авсаархан хаус'}, {mn:'Жижиг, оновчтой шийдэлтэй хаус.', en:'A small house with an efficient layout.'}, 100, 3, 2, ['compact', 'bigGlass'])
  ];
  /* "Монголд баригдах хаус" — the studio's own ready house projects. Renders, plans and elevations are
     produced from the same room geometry, so every number on the page matches the drawings. */
  window.PSP_PLANS = [
    {
      slug:'khangai160', code:'PSP-H160', house:true,
      title:{mn:'Хангай 160: хоёр давхар, 3 унтлагын өрөө', en:'Khangai 160: two storeys, 3 bedrooms'},
      lead:{mn:'Бараг дөрвөлжин суурьтай хоёр давхар нь ижил талбайтай нэг давхраас гадна гадаргуу багатай тул дулаанаа сайн хадгална. Эгц дээвэр цас хуримтлуулахгүй.', en:'Two storeys on a nearly square footprint have less outside surface than one storey of the same area, so the house holds heat better. The steep roof sheds snow.'},
      roof:{type:'gable', color:'#2b2d31', mat:'seam', pitch:38}, facade:'timber', cladding:{mn:'Доод давхар цагаан шавардлага, дээд давхар хар мод', en:'White render below, black timber above'}, tags:['twoStorey', 'study', 'twoBaths', 'vestibule', 'steepRoof'],
      dims:{w:10.32, d:9.12, h:11.0},
      floors:[{rooms:[R('living',0,3.8,5.4,4.6,'Зочны өрөө','Living room'), R('kitchen',0,0,5.4,3.8,'Гал тогоо, хоолны өрөө','Kitchen, dining'), R('hall',5.4,6.6,2.1,1.8,'Тамбур','Vestibule'), R('storage',7.5,6.6,2.1,1.8,'Техник','Plant'), R('hall',5.4,3.4,4.2,3.2,'Үүдний өрөө','Entry hall'), R('bath',5.4,0,2.1,3.4,'АЦӨ 1','Bath 1'), R('hall',7.5,0,2.1,3.4,'Шат','Stair')]},
        {rooms:[R('bed',0,4.6,4.6,3.8,'Унтлагын өрөө 2','Bedroom 2'), R('bed',4.6,4.6,5,3.8,'Мастер унтлага','Master bedroom'), R('hall',3.4,3.4,6.2,1.2,'Коридор','Hall'), R('bed',0,0,3.4,4.6,'Унтлагын өрөө 3','Bedroom 3'), R('bath',3.4,0,2.1,3.4,'АЦӨ 2','Bath 2'), R('study',5.5,0,2,3.4,'Ажлын өрөө','Study'), R('hall',7.5,0,2.1,3.4,'Шат','Stair')]}]
    },
    {
      slug:'tal100', code:'PSP-H100', house:true,
      title:{mn:'Тал 100: нэг давхар, 3 унтлагын өрөө', en:'Tal 100: single storey, 3 bedrooms'},
      lead:{mn:'Тал нутгийн нам, урт дүрстэй байшин. Унтлагын өрөөнүүд хойд талдаа коридороор тусгаарлагдаж, том цонхтой зочны өрөө урагшаа нээгдэнэ.', en:'A low, long house for open steppe. Bedrooms sit to the north behind a corridor while the living room opens south through a large window.'},
      roof:{type:'gable', color:'#2b2d31', mat:'seam', pitch:24}, facade:'wood', cladding:{mn:'Босоо модон өнгөлгөө, чулуун цоколь', en:'Vertical timber cladding, stone plinth'}, tags:['oneStorey', 'wood', 'vestibule', 'southSun'],
      dims:{w:12.72, d:9.12, h:6.2},
      floors:[{rooms:[R('living',0,4.4,5.4,4,'Зочны өрөө','Living room'), R('kitchen',5.4,4.4,3.4,4,'Гал тогоо','Kitchen'), R('hall',8.8,6.6,1.8,1.8,'Тамбур','Vestibule'), R('storage',10.6,6.6,1.4,1.8,'Техник','Plant'), R('hall',8.8,4.4,3.2,2.2,'Үүдний өрөө','Entry hall'), R('hall',3.4,3.2,8.6,1.2,'Коридор','Corridor'), R('bed',0,0,3.4,4.4,'Унтлагын өрөө 1','Bedroom 1'), R('bath',3.4,0,2.2,3.2,'АЦӨ','Bath'), R('bed',5.6,0,3.2,3.2,'Унтлагын өрөө 2','Bedroom 2'), R('bed',8.8,0,3.2,3.2,'Унтлагын өрөө 3','Bedroom 3')]}]
    },
    {
      slug:'selbe233', code:'PSP-H233', house:true,
      title:{mn:'Сэлбэ 233: орчин үеийн хоёр давхар', en:'Selbe 233: contemporary two-storey'},
      lead:{mn:'Олон хүүхэдтэй, эсвэл гэрээсээ ажилладаг айлд: 4 унтлагын өрөө, ажлын өрөө, 3 АЦӨ, угаалгын өрөө, байшинтай холбоотой гараж.', en:'For larger families or working from home: four bedrooms, a study, three bathrooms, a laundry and an attached garage.'},
      roof:{type:'flat'}, facade:'stone', cladding:{mn:'Чулуун өнгөлгөө, цагаан шавардлага', en:'Stone cladding and white render'}, tags:['twoStorey', 'garage', 'study', 'modern', 'bigGlass', 'vestibule'],
      dims:{w:16.32, d:9.72, h:7.2},
      floors:[{rooms:[R('living',0,4,6,5,'Зочны өрөө','Living room'), R('kitchen',0,0,6,4,'Гал тогоо, хоолны өрөө','Kitchen, dining'), R('hall',6,7.2,2.4,1.8,'Тамбур','Vestibule'), R('study',8.4,5.6,3,3.4,'Ажлын өрөө','Study'), R('hall',6,3.4,2.4,3.8,'Үүдний өрөө','Entry hall'), R('hall',8.4,3.4,3,2.2,'Коридор','Hall'), R('bath',6,0,1.6,3.4,'АЦӨ 1','Bath 1'), R('storage',7.6,0,1.7,3.4,'Техник','Plant'), R('hall',9.3,0,2.1,3.4,'Шат','Stair'), R('garage',11.4,2.4,4.2,6.6,'Гараж','Garage')]},
        {rooms:[R('bed',0,4.8,5,4.2,'Унтлагын өрөө 2','Bedroom 2'), R('bed',5,4.8,3.2,4.2,'Унтлагын өрөө 3','Bedroom 3'), R('bed',8.2,4.8,3.2,4.2,'Унтлагын өрөө 4','Bedroom 4'), R('hall',4,3.4,7.4,1.4,'Коридор','Hall'), R('bed',0,0,4,4.8,'Мастер унтлага','Master bedroom'), R('bath',4,0,2,3.4,'АЦӨ 2','Ensuite'), R('bath',6,0,1.8,3.4,'АЦӨ 3','Bath 3'), R('storage',7.8,0,1.5,3.4,'Угаалга, хувцас','Laundry'), R('hall',9.3,0,2.1,3.4,'Шат','Stair')]}]
    },
    {
      slug:'ger64', code:'PSP-H64', house:true,
      title:{mn:'Гэр 64: анхны байшин', en:'Ger 64: a first house'},
      lead:{mn:'Гэрээс байшинд шилжих өрхөд зориулсан, багахан хашаанд багтах авсаархан төлөвлөлт. Тамбур хүйтнийг тогтоож, зочны өрөө, гал тогоо урд нар луу харна.', en:'A compact plan for families moving from a ger into a house, sized for a small khashaa plot. The vestibule keeps the cold out; living room and kitchen face the southern sun.'},
      roof:{type:'gable', color:'#2b2d31', mat:'seam', pitch:32}, facade:'plaster', cladding:{mn:'Цагаан шавардлага, хар модон булан', en:'White render with a larch corner'}, tags:['oneStorey', 'compact', 'vestibule', 'southSun'],
      dims:{w:9.12, d:8.52, h:6.8},
      floors:[{rooms:[R('living',3,3.4,5.4,4.4,'Зочны өрөө, гал тогоо','Living, kitchen'), R('hall',0,6,3,1.8,'Тамбур','Vestibule'), R('hall',0,3.4,3,2.6,'Коридор','Hall'), R('bath',0,-0,1.9,3.4,'АЦӨ','Bath'), R('bed',1.9,-0,3.2,3.4,'Унтлагын өрөө 1','Bedroom 1'), R('bed',5.1,-0,3.3,3.4,'Унтлагын өрөө 2','Bedroom 2')]}]
    },
    {
      slug:'tuul168', code:'PSP-H168', house:true,
      title:{mn:'Туул 168: гаражтай, нэг давхар', en:'Tuul 168: single storey with garage'},
      lead:{mn:'Гараж байшинтай нэг дээвэр дор тул өвөл гадагш гарахгүй машиндаа суудаг. Мастер унтлага өөрийн АЦӨ-тэй, техникийн өрөө гараж талдаа тусдаа.', en:'The garage shares the roof with the house, so in winter you reach the car without going outside. Master suite with its own bathroom; plant room kept on the garage side.'},
      roof:{type:'gable', color:'#5a4034', mat:'seam', pitch:20}, facade:'brick', cladding:{mn:'Бараан тоосго, шинэсэн өнгөлгөө', en:'Dark brick with larch cladding'}, tags:['oneStorey', 'garage', 'twoBaths', 'vestibule'],
      dims:{w:19.32, d:9.72, h:6.0},
      floors:[{rooms:[R('living',0,4.4,6,4.6,'Зочны өрөө','Living room'), R('kitchen',6,4.4,4.2,4.6,'Гал тогоо','Kitchen'), R('hall',10.2,7.2,1.8,1.8,'Тамбур','Vestibule'), R('bath',12,7.2,2.4,1.8,'Зочны АЦӨ','WC'), R('hall',10.2,4.4,4.2,2.8,'Үүдний өрөө','Entry hall'), R('hall',4,3.2,10.4,1.2,'Коридор','Corridor'), R('bed',0,0,4,4.4,'Мастер унтлага','Master bedroom'), R('bath',4,0,2,3.2,'АЦӨ 1','Ensuite'), R('bed',6,0,3.2,3.2,'Унтлагын өрөө 2','Bedroom 2'), R('bath',9.2,0,2,3.2,'АЦӨ 2','Bath'), R('bed',11.2,0,3.2,3.2,'Унтлагын өрөө 3','Bedroom 3'), R('garage',14.4,2.6,4.2,6.4,'Гараж','Garage'), R('storage',14.4,-0,4.2,2.6,'Техникийн өрөө','Plant room')]}]
    }
  ];
  window.PSP_PLANS.forEach(function(p){
    var d = 'images/plans/' + p.slug + '/';
    p.images = [
      {src:d + 'day.webp', b:{mn:'3D —', en:'3D —'}, cap:{mn:'Гадна төрх', en:'Exterior'}},
      {src:d + 'entry.webp', b:{mn:'3D —', en:'3D —'}, cap:{mn:'Орц', en:'Entrance'}}
    ].concat(p.floors.map(function(_, i){ return {src:d + 'cut-' + (i + 1) + '.webp', b:{mn:'3D зүсэлт —', en:'3D cut —'}, cap:i ? {mn:'2-р давхар', en:'First floor'} : {mn:'1-р давхар', en:'Ground floor'}}; }))
     .concat([{src:d + 'elev-s.webp', fit:true, b:{mn:'Фасад —', en:'Elevation —'}, cap:{mn:'Урд', en:'South'}}, {src:d + 'elev-w.webp', fit:true, b:{mn:'Фасад —', en:'Elevation —'}, cap:{mn:'Баруун', en:'West'}}]);
    p.sheets = p.floors.map(function(_, i){ return {src:d + 'plan-' + (i + 1) + '.webp', cap:i ? {mn:'2-р давхрын план', en:'First floor plan'} : {mn:'1-р давхрын план', en:'Ground floor plan'}}; });
    p.note = {mn:'Эскизийн шатны төсөл. Ажлын зургийг таны газар, инженер-геологийн дүгнэлтэд тохируулж, мөрдөгдөж буй норм дүрмийн дагуу боловсруулна.', en:'Sketch-stage project. Working drawings are adapted to your plot and soil report and prepared to the building codes in force.'};
  });
  window.PSP_PLANS = window.PSP_PLANS.concat(CONCEPTS);
})();
