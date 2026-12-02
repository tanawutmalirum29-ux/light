(function(root){'use strict';const O=root.LightOptics,{P,targetSet}=O;
const raw=[
 ['First light','Split a white beam into five wavelengths.',520,[P('p','prism',240,520,-.1)]],
 ['The reflection','Separate the spectrum, then fold its path.',430,[P('p','prism',250,430,0),P('m','mirror',369.9322695190554,331.9867592265963,-2.196648306714516)]],
 ['Focus','Use a converging lens before the prism.',430,[P('l','convexLens',175,424,0),P('p','prism',350,430,-.08),P('m','mirror',510.1858800930462,271.0750577062171,-2.2120061796775383)]],
 ['Divergence','Steer light with a diverging lens and a mirror.',430,[P('l','concaveLens',175,436,0),P('p','prism',350,430,-.08),P('m','mirror',508.4030942608689,266.5883206375305,-2.221354322983723)]],
 ['Curved reflection','A curved reflective surface redirects the spectrum.',520,[P('l','convexLens',175,520,0),P('p','prism',350,520,0),P('m','concaveMirror',511.5861262699408,379.0551866630791,-1.9716483067145167)]],
 ['The final spectrum','A negative lens and convex mirror complete the circuit.',430,[P('l','concaveLens',175,436,0),P('p','prism',350,430,-.18),P('m','convexMirror',557.1277535358554,229.2836847991997,-1.5864487286592617)]],
 ['Long arc','A prism and a concave mirror create a wide fan.',430,[P('p','prism',250,430,0),P('m','concaveMirror',411.66127067102923,288.8742266767846,-1.9716483067145165)]]
];
const levels=raw.map(([name,desc,y,solution],i)=>{const source={x:65,y,a:0},cal=targetSet(source,solution);if(!cal)throw Error('Bad calibration '+i);return {name,desc,source,solution,targets:cal.targets,spacing:cal.spacing,limit:[22,38,55,55,55,55,38][i]};});root.LightLevels=levels;if(typeof module!=='undefined')module.exports=levels;
})(globalThis);
