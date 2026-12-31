(function(root){
class Calculator {
 constructor(){this.power=true;this.decimals='F';this.constant=false;this.clear()}
 clear(){this.entry='0';this.total=0;this.pending=null;this.repeat=null;this.fresh=true;this.error=false}
 format(n,mode=this.decimals){
   if(!Number.isFinite(n)||Math.abs(n)>=1e8)return null;
   if(Math.abs(n)<1e-8)n=0;
   let s;
   if(mode!=='F'){s=n.toFixed(Number(mode));if(s.replace('.','').length<=8)return s}
   for(let p=8;p>=1;p--){s=Number(n.toPrecision(p)).toString();if(!s.includes('e')&&s.replace('.','').length<=8)return s}
   return null;
 }
 result(n){const s=this.format(n,'F');if(s===null){this.error=true;this.entry='E';this.pending=null;this.repeat=null;return false}this.entry=s;this.total=Number(s);this.fresh=true;return true}
 get display(){return !this.power?'':this.error?'E':this.fresh&&this.decimals!=='F'?this.format(Number(this.entry))??'E':this.entry}
 setDecimals(v){this.decimals=v}
 togglePower(){this.power=!this.power;this.clear();return this.power}
 operation(a,b,k){return k==='*'?a*b:b===0?NaN:a/b}
 press(k){
   if(k==='power'){this.togglePower();return}
   if(!this.power)return;
   if(k==='C'){this.clear();return}
   if(k==='CI'||k==='CE'){if(this.error){this.clear();return}this.entry='0';this.fresh=false;return}
   if(k==='K'){this.constant=!this.constant;if(!this.constant)this.repeat=null;return}
   if(this.error)return;
   if(/^[0-9.]$/.test(k)){
      if(this.fresh){this.entry='0';this.fresh=false}
      if(k==='.'&&this.entry.includes('.'))return;
      const s=k==='.'?this.entry+'.':this.entry==='0'?k:this.entry+k;
      if(s.replace('.','').length<=8)this.entry=s;
      return
   }
   if(k==='sign'){if(this.entry!=='0'){const s=this.entry.startsWith('-')?this.entry.slice(1):'-'+this.entry;if(s.replace('.','').length<=8)this.entry=s;if(this.fresh&&!this.pending)this.total=Number(this.entry)}return}
   if(k==='back'){if(!this.fresh){this.entry=this.entry.slice(0,-1);if(!this.entry||this.entry==='-')this.entry='0'}return}
   if(k==='*'||k==='/'){
      if(this.pending&&!this.fresh){const x=this.operation(this.pending.a,Number(this.entry),this.pending.op);if(!this.result(x))return}
      this.pending={a:Number(this.entry),op:k};this.repeat=null;this.fresh=true;return
   }
   if(['+=','-=','='].includes(k)){
      const b=Number(this.entry),negative=k==='-=';
      if(this.pending){
        const {a,op}=this.pending;this.pending=null;
        const n=this.operation(a,b,op);
        if(this.result(negative?-n:n)&&this.constant)this.repeat={op,value:op==='*'?a:b};
        return
      }
      if(this.constant&&this.repeat){const n=this.repeat.op==='*'?b*this.repeat.value:this.operation(b,this.repeat.value,'/');this.result(negative?-n:n);return}
      if(!this.fresh)this.result(this.total+(negative?-b:b));
      else if(negative)this.result(-b);
   }
 }
}
if(typeof module!=='undefined')module.exports=Calculator;else root.Calculator=Calculator
})(globalThis)
