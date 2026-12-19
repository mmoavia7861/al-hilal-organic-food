const sharp=require('sharp'), fs=require('fs'), path=require('path');
const src=process.env.HOME+'/workspace/user/media_library/image/';
const F=n=>src+'WhatsApp_Image_2026-12-18_at_'+n;
const jobs=[
 ['2.21.00_PM.jpeg','hero-honey-ghee.jpg',1400],['2.20.59_PM__1.jpeg','honey-jars.jpg',1100],
 ['2.21.01_PM__1.jpeg','ghee-jar.jpg',1000],['2.21.02_PM.jpeg','ghee-label.jpg',900],
 ['2.21.00_PM__1.jpeg','dry-fruits-honey.jpg',1100],['2.24.27_PM.jpeg','panjiri.jpg',1100],
 ['9.29.18_PM.jpeg','shilajit.jpg',1100],['2.20.49_PM.jpeg','ghee-pots.jpg',1100],
 ['2.20.50_PM.jpeg','honeycomb.jpg',1100],['2.21.00_PM__2.jpeg','honeycomb-bowl.jpg',1100],
 ['2.20.58_PM.jpeg','stock-jars.jpg',1100],['2.20.59_PM.jpeg','packing.jpg',1100],
 ['2.21.01_PM.jpeg','stock-rows.jpg',1100],['2.21.01_PM__2.jpeg','label-jar.jpg',900]];
(async()=>{for(const [f,out,w] of jobs){
 let img=sharp(F(f)).rotate();
 if(out==='ghee-label.jpg'||out==='label-jar.jpg'){const m=await sharp(F(f)).metadata(); img=sharp(F(f)).extract({left:0,top:Math.round(m.height*0.16),width:m.width,height:Math.round(m.height*0.72)});}
 await img.resize({width:w,withoutEnlargement:true}).jpeg({quality:82,mozjpeg:true}).toFile('public/images/'+out);
 console.log(out,fs.statSync('public/images/'+out).size);
}})();
