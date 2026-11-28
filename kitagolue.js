const objs=["xs25_04a9riicz6426io","08o69jz320fkhe2","31e808ogkczw359a6","cila84koz06a953","ml5a4oz1107a871","ok2t1eoz6aa521","xs26_0ca9eg8oz69bq23","0ca9lmz699r443","0g8426ge93z8llc221","0gil5a8cz345chr","0mlhik8a6z12268d","0mll2zo9go3qic","0o4a5lmz9f0321023","255mggzcilka9ozx1","354mikozx122cj96","660uhjob96zx66","9v0c88cz12eh953","ca2bqik8z359a6","ml5iz14t1dl2zx11","xs27_0ca1bqicz2597066","0g88brz34baqaa6","0i5p688gz34bc1dd","255m88a6z255d871","2llm86picz012453","69bojhu0652zx66","8kic0ciarzx359a6","8kk69ngciczx35421","ciab9aczmk453z11","g88q59a4z1789qic","ml5a4oz1248c1d96","mm0mp2sgz122c543","qd1e8gzo4pbipz01","xs28_031km92sgz6a870643","0md1u08u156z122611","255q8id96z69a521","31e80g9fgkczw330343","4a9bq2koz255d443","64k69riiczw11x6513","697o3di4ozw349701","69n8b9mkiczx1243","8u1j8bbgz34a9611","g88m9a4o0ooz0125aa43","g8eh5m88gz121ei871","wmll2zgbagqb8oz11","xs29_069di8cik8zcie0343","069di8cik8zoie0343","08kkjqicz0ggcik8z1243","0cq1ug62s0ccz65y0321","0g8o6996z34aa6178k8","2lm0e996z345d853","35s2koz259c5iq23","c84c84km453z3303543","ca1u0u92sgz311y01243","cimk2qbaq4ozx65y01","cko0uhjob96zx346","g88b9m44oz122bkl91","g88m952z122ro3qic","g88r96z122629e0e93","g8ehlm88gz121ei871","g8ehrgn96z178a6","xs30_0g8ehlmz3egje0346","0ggm9jqik8z12430eio","0j96o6icz1qa2t5zw11","0o4imgu156z1787066","25t248cggzx11diqa96","2lm88gz3egnc1d96","31e8g0s4oa52zc871w321","31e8g0sa2sgzc871w343","354kb9aczxdd0e913","358mhfgc4ozx69c321","3lkm2c8a6z1245d96","699m88gzw2fgif02552","69bqik8zciim4k8zx11","ca23qicz359f0cko","ci6k9bo8a6zw11x23156","g88cimgu156z123c96","g88m5l68oz122dkl91","g88mlhe8gz121eia611","g88mlhe8gz121eio1221","gs2pmwo4kozx344d943","xs31_0g88bbgzol58e1diic","0kc0si96zo97oi6z643","2530f9a4zxgbhd59a4zy01","39eg6t1eoz0178a511","651ug6d1eozx69c321","699eg6t1eozx35871","69bqiczciqiicz066","g886ll2zdlhjk9zx66","g88m44m453z122dlld","g8ieg62s53z123clp1","wciqb96zciqiicz066","xs32_03pc0cp3zw6b8b6z6513","0ca9b871zra1t552z011","0g8kk6is079cz3egnc","0okkbaq3qicz4aa611","354ljgzw344d996zw6513","39egmi4oz699607853","3jgf92sgz122dkhe21","4a9mge2oc2qcz0643x1221","699egmicz697012ego","699m4kozmlla22acz1","69bqa4ogka4zwmk452zw11","8e1dqz35s1u2qrzx1","ca9lmz354no3qic","caab9a4oz355d95d","caaj2ac0s4ozw17897011","caarh6o8gz330eio121","ci6o6p5izw110785d96","ciabaicz8kiricz066","g08ehlmzdl1eia43zw11","g84q2riiczd55dia4","g886l5a8ozdlh95d11","g88m952z123cikmkia4zy21","mmgu1ug628cz1226066","mmgu1ug628cz1226426","xmll2z8eh6o5d96zw121","xs33_0j5c487p46z349d1dd","0o4cwc8a53zog5dhd553","6is0gbbo79icz643w121","g8idj8r3ob96z123032","g8j1u066z1254ll2z0ca43","ggmm0u1v0sicz1w121074","xg0s2t3ob96z69d543w1","xs34_br0raiczbmgmkiczx1","ml1e8wcik8z18f1d953","xs35_0g8ka9m88m453z122dia521","0g8ka9m88q552z122dia521","xs36_259eg8gz04aidiidik8zy01243","xo8bb8b96z69jc2s53zx11"];
const cnv=document.getElementById("canvas");
const ctx=canvas.getContext("2d");
let mousx=0;
let mousy=0;
let page=1;
let curr="";
let box=0;
let npp=48;
let cpage=[];
const lp=Math.ceil(objs.length/npp);
//ripped straight from apgacha 
function drawobj(apg,size,startx,starty){
    ctx.fillStyle="white";
    if (apg[0] != "m" && apg[0] != "y"){
	    let code = apg.split("_")[1];
		let x=startx;
		let y=starty;
		for (let i=0; i<code.length; i++){
		    let bin=parseInt(code[i],36).toString(2).padStart(5,"0");
			switch (bin){
			    case "100000":
                    x+=10*size;
					break;
			    case "100001":
			        x+=15*size;
					break;
				case "100010":
				    x+=(20+(5*parseInt(code[i+1],36)))*size;
					i++;
					break;
			    case "100011":
			        x=startx;
			        y+=25*size;
					break;
			    default:
			        for (let j=0; j<bin.length+1; j++){
			            if (bin[5-j]==="1"){
				            ctx.fillRect(x,y+5*j*size-5,5*size,5*size);
				        }
			        }
		            x+=5*size;
			}
		}
	}
}
cnv.addEventListener("mousemove", function(e){
    const rect=canvas.getBoundingClientRect();
	mousx=e.clientX-rect.left;
	mousy=e.clientY-rect.top;
	const boxn=(8*Math.floor(mousy/90)+Math.floor(mousx/90));
	if (mousy>=1&&mousy<=539){
		if (page===lp){
			if (boxn>cpage.length-1){
				box=cpage.length-1;
			}else{
				box=boxn;
			}
		}else{
			box=boxn;
		}
	}
});
document.addEventListener("keydown",function(e){
	const key=e.key;
	if (key==="ArrowRight" || key==="d" || key==="D"){
		if (page<=lp-1){
			page+=1;
			if (page===lp){
				box=objs.length-(npp*Math.floor(objs.length/npp))-1
			}
		}
	} else if (key==="ArrowLeft" || key==="a" || key==="A"){
		if (page>=2){
			page-=1;
		}
	}
});
cnv.addEventListener("click", function(e){
	window.location.href="https://catagolue.hatsya.com/object/"+(cpage[box])+"/b3s23";
});
function draw(){
	ctx.fillStyle="black";
	ctx.fillRect(0,0,cnv.width,cnv.height);
	ctx.fillStyle="#7f0000";
	ctx.fillRect((box%8)*90,Math.floor(box/8)*90,90,90);
	let curx=0;
	let cury=0;
	cpage=objs.slice(npp*(page-1),npp*page);
	cpage.forEach((h)=>{
		drawobj(h,1,curx,cury);
		curx+=90;
		if (curx>=720){
			cury+=90;
			curx=0;
		}
	});
	ctx.font="12pt Consolas";
	ctx.fillText(page+"/"+lp, 655, 555);
	ctx.fillText(cpage[box].slice(0,2)==="xs" ? cpage[box] : curr+cpage[box], 0, 555);
	ctx.fillText(1+box+npp*(page-1), 350, 555);
    requestAnimationFrame(draw);
}
function init(){
	let curr="";
	objs.forEach((i)=>{
		    if (i.slice(0,2)==="xs"){
				curr=i.slice(0,5);
			}else{
				objs[objs.indexOf(i)]=curr+i;
			}
	});
}
init();
draw();