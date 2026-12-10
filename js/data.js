/* ============================================================
   SAMPLE DATA — signboards, stats, attractions, destinations
   ============================================================ */
const SIGNBOARDS = [
  { id:'b1', name:'Elephant Corridor', road:'NH 44', km:212, status:'danger', animal:'Asian Elephant · herd of 4', distance:'850 m', speed:'30 km/h', clearance:134, corridor:'Bandipur Elephant Corridor',
    x:21, y:41, protected:'Asian Elephant (Endangered — Schedule I)', roadType:'National Highway, 2-lane with shoulder', forest:'Bandipur Tiger Reserve buffer zone',
    desc:'One of the busiest elephant crossing points on NH 44, connecting the core zone of Bandipur to seasonal water sources across the highway. Herds cross most frequently at dusk.',
    peak:[10,20,35,60,90,70,40,15], avgDuration:'3m 40s', migration:'October – December',
    attractions:[
      {name:'Bandipur National Park', meta:'6.2 km · Safari gate', icon:'tree'},
      {name:'Gopalaswamy Betta Viewpoint', meta:'11 km · Sunset point', icon:'compass'},
      {name:'Moyar Waterfalls', meta:'14.8 km · Seasonal', icon:'waterfall'},
    ],
    updates:[
      {tag:'ADVISORY',color:'danger',text:'Forest department confirms a resident herd crossing near km 212 through this week — reduce speed to 30 km/h between 6–8 PM.',date:'Today'},
      {tag:'MOVEMENT',color:'warn',text:'Thermal sensors logged 3 crossing events in the last 24 hours, up from a weekly average of 1.',date:'Today'},
      {tag:'MAINTENANCE',color:'safe',text:'Solar panel on signboard EC-04 cleaned and recalibrated after dust accumulation.',date:'2 days ago'},
    ]},
  { id:'b2', name:'Deer Crossing', road:'SH 17', km:48, status:'warn', animal:'Spotted Deer · small group', distance:'1.4 km', speed:'45 km/h', clearance:96, corridor:'Mudumalai Wildlife Corridor',
    x:53, y:19, protected:'Spotted Deer / Chital', roadType:'State Highway, single carriageway', forest:'Mudumalai buffer forest',
    desc:'A shaded stretch bordering dense scrub where spotted deer frequently graze close to the road edge, especially in early morning light.',
    peak:[30,45,50,30,20,25,55,60], avgDuration:'1m 50s', migration:'Year-round, peaks after monsoon',
    attractions:[
      {name:'Mudumalai Tiger Reserve', meta:'3.1 km · Entry gate', icon:'tree'},
      {name:'Kargudi Eco Point', meta:'5 km · Trekking base', icon:'compass'},
    ],
    updates:[
      {tag:'MOVEMENT',color:'warn',text:'Motion sensors detected repeated grazing activity along the shoulder since sunrise.',date:'Today'},
      {tag:'WEATHER',color:'warn',text:'Light morning fog reported — visibility reduced to roughly 80 metres.',date:'Today'},
    ]},
  { id:'b3', name:'Leopard Trail', road:'NH 44', km:226, status:'safe', animal:'No active movement', distance:'2.1 km', speed:'60 km/h', clearance:0, corridor:'Bandipur Elephant Corridor',
    x:70, y:16, protected:'Indian Leopard', roadType:'National Highway, 2-lane', forest:'Bandipur core–buffer transition',
    desc:'A quieter monitoring point that flags nocturnal leopard movement. Daytime crossings are rare; the sign mainly serves as an early warning for dusk travel.',
    peak:[5,5,10,10,5,5,20,45], avgDuration:'0m 55s', migration:'Nocturnal, all year',
    attractions:[{name:'Theppakadu Safari Gate', meta:'8.4 km · Elephant camp', icon:'tree'}],
    updates:[{tag:'MAINTENANCE',color:'safe',text:'Camera firmware updated across all boards on this stretch.',date:'3 days ago'}]},
  { id:'b4', name:'Fallen Tree — SH 17', road:'SH 17', km:52, status:'warn', animal:'Road hazard · no animal detected', distance:'3.6 km', speed:'40 km/h', clearance:0, corridor:'Mudumalai Wildlife Corridor',
    x:59, y:53, protected:'—', roadType:'State Highway, single carriageway', forest:'Mudumalai buffer forest',
    desc:'A large branch came down after last night\'s storm and is partially blocking the left lane. Forest department has been notified for clearance.',
    peak:[0,0,0,0,0,0,0,0], avgDuration:'—', migration:'—',
    attractions:[],
    updates:[{tag:'ROAD',color:'warn',text:'Driver report and thermal camera confirm a fallen branch partially blocking the left lane.',date:'2 hours ago'}]},
  { id:'b5', name:'Sloth Bear Zone', road:'NH 212', km:88, status:'safe', animal:'No active movement', distance:'4.9 km', speed:'55 km/h', clearance:0, corridor:'Nagarahole Buffer Corridor',
    x:36, y:66, protected:'Sloth Bear', roadType:'National Highway, 2-lane', forest:'Nagarahole buffer zone',
    desc:'Sloth bears occasionally forage along the embankment after rain when termite mounds are exposed. Activity is highest at twilight.',
    peak:[10,10,15,10,5,10,30,50], avgDuration:'2m 05s', migration:'Post-monsoon, Aug–Sep',
    attractions:[{name:'Nagarahole National Park', meta:'5.6 km · Boat safari', icon:'tree'}],
    updates:[{tag:'ADVISORY',color:'safe',text:'No unusual activity reported this week; signboard operating normally.',date:'Yesterday'}]},
  { id:'b6', name:'Gaur Crossing', road:'NH 212', km:94, status:'danger', animal:'Indian Gaur · bull sighted', distance:'6.3 km', speed:'25 km/h', clearance:210, corridor:'Nagarahole Buffer Corridor',
    x:81, y:70, protected:'Indian Gaur (Vulnerable)', roadType:'National Highway, 2-lane with shoulder', forest:'Nagarahole core boundary',
    desc:'A solitary bull gaur has been resting near the shoulder for the past hour. Gaur are unpredictable at close range — signboards are broadcasting a mandatory slow zone.',
    peak:[15,20,25,20,15,20,40,55], avgDuration:'4m 10s', migration:'Year-round',
    attractions:[{name:'Nagarahole Safari Gate', meta:'2.8 km', icon:'tree'}],
    updates:[{tag:'ADVISORY',color:'danger',text:'Forest patrol dispatched after a bull gaur was seen resting on the road shoulder.',date:'34 min ago'}]},
];

// Extra AI / statistics metadata per crossing — kept separate from SIGNBOARDS so the
// core marker → popup → details data model stays untouched.
const CROSSING_EXTRA = {
  b1: { confidence:97, detected:'4 minutes ago', today:5, week:31, peakHourLabel:'6 – 9 PM', activeMonth:'November',
    history:[
      {date:'Today, 6:42 PM', text:'Herd of 4 elephants crossed near km 212, signboard held a 3m 40s slow zone.'},
      {date:'Yesterday, 7:10 PM', text:'Single elephant crossing detected, cleared in 2m 05s with no incidents.'},
      {date:'3 days ago', text:'Forest patrol confirmed a resident herd feeding near the shoulder overnight.'},
    ]},
  b2: { confidence:91, detected:'12 minutes ago', today:3, week:22, peakHourLabel:'6 – 8 AM', activeMonth:'August',
    history:[
      {date:'Today, 7:05 AM', text:'Small group of spotted deer grazing along the shoulder for roughly 15 minutes.'},
      {date:'2 days ago', text:'Deer crossing logged just after sunrise, drivers advised to slow to 45 km/h.'},
      {date:'Last week', text:'Fencing on the eastern shoulder repaired after repeated crossing activity.'},
    ]},
  b3: { confidence:null, detected:'—', today:0, week:4, peakHourLabel:'9 PM – 12 AM', activeMonth:'December',
    history:[
      {date:'2 nights ago', text:'Thermal camera logged a leopard passing through at 11:40 PM, no vehicles present.'},
      {date:'Last week', text:'Camera firmware updated across this stretch to improve night detection.'},
    ]},
  b4: { confidence:88, detected:'2 hours ago', today:1, week:2, peakHourLabel:'—', activeMonth:'—',
    history:[
      {date:'2 hours ago', text:'Fallen branch reported by a driver and confirmed by roadside camera.'},
      {date:'Last month', text:'Similar deadfall cleared within 40 minutes of forest department dispatch.'},
    ]},
  b5: { confidence:null, detected:'—', today:0, week:3, peakHourLabel:'6 – 8 PM', activeMonth:'September',
    history:[
      {date:'Yesterday', text:'Sloth bear foraging spotted briefly near the embankment at dusk.'},
      {date:'4 days ago', text:'No unusual movement — signboard operating on routine monitoring.'},
    ]},
  b6: { confidence:99, detected:'34 minutes ago', today:2, week:9, peakHourLabel:'5 – 7 PM', activeMonth:'July',
    history:[
      {date:'34 minutes ago', text:'Bull gaur detected resting on the road shoulder, mandatory slow zone active.'},
      {date:'Last week', text:'Gaur crossing cleared in 3m 50s with a forest patrol on standby.'},
    ]},
};

const ATTRACTION_INFO = {
  'Bandipur National Park': {hours:'6:00 – 9:00 AM · 3:00 – 5:30 PM', desc:'Core tiger reserve offering jeep and bus safaris through dry deciduous forest.'},
  'Gopalaswamy Betta Viewpoint': {hours:'6:00 AM – 6:00 PM', desc:'A hilltop temple and viewpoint with sweeping views over the Bandipur canopy.'},
  'Moyar Waterfalls': {hours:'Best after monsoon, Jul – Oct', desc:'A seasonal cascade tucked into the gorge separating two reserve boundaries.'},
  'Mudumalai Tiger Reserve': {hours:'6:00 – 9:00 AM · 2:00 – 5:00 PM', desc:'Dense teak and bamboo forest known for elephant and gaur sightings.'},
  'Kargudi Eco Point': {hours:'7:00 AM – 5:00 PM', desc:'A quiet forest-department base with short guided nature walks.'},
  'Theppakadu Safari Gate': {hours:'6:30 – 9:00 AM · 3:00 – 5:30 PM', desc:'Entry point for the region\'s oldest elephant camp and van safaris.'},
  'Nagarahole National Park': {hours:'6:00 AM – 5:00 PM', desc:'Riverine forest famous for boat safaris along the Kabini backwaters.'},
  'Nagarahole Safari Gate': {hours:'6:00 – 9:00 AM · 3:00 – 6:00 PM', desc:'Main check post for jeep safaris into the Nagarahole buffer zone.'},
};

const SAFETY_TIPS = [
  {icon:'gauge', name:'Drive slowly'},
  {icon:'megaphone', name:'Do not honk'},
  {icon:'beam', name:'Use low beam'},
  {icon:'shield', name:'Stay inside vehicle'},
  {icon:'paw', name:'Avoid feeding wildlife'},
];

const HAZARD_TYPES = ['Animal Sighting','Fallen Tree','Pothole','Road Damage','Accident','Forest Fire','Broken Signboard','Low Visibility'];

const DESTINATIONS = [
  {name:'Bandipur National Park', meta:'Wildlife corridor · 850m ahead', icon:'tree'},
  {name:'Mudumalai Tiger Reserve', meta:'Wildlife corridor · 12 km', icon:'tree'},
  {name:'Nagarahole National Park', meta:'Wildlife corridor · 24 km', icon:'tree'},
  {name:'Ooty via NH 44', meta:'Destination · 68 km', icon:'compass'},
  {name:'Mysuru via SH 17', meta:'Destination · 41 km', icon:'compass'},
  {name:'Gopalaswamy Betta Viewpoint', meta:'Scenic point · 11 km', icon:'compass'},
];
