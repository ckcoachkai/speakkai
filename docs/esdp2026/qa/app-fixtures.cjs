'use strict';
// Deliberately synthetic length and routing fixtures. Never exported to stage.
const pair=(en,zh)=>({en,zh});
function fixtures(n=1000) {
  const data={};
  const strategies={};
  const subcategories={};
  for(let i=0;i<3;i++) strategies[i]=pair('TEST strategy '+(i+1)+' • '.repeat(2)+'A practice instruction of medium length.', '测试策略'+(i+1)+'。这是模拟学生看到提示时的页面排版。');
  for(let i=0;i<12;i++) subcategories['sub'+i]=pair('Test group '+(i+1), '测试分类'+(i+1));
  data['library.json']={strategies,subcategories};
  for(const name of ['words','quotes']) {
    const isA=name==='words';
    data[name+'/index.json']=Array.from({length:n},(_,i)=>{
      const id=(isA?'A':'B')+String(i+1).padStart(4,'0');
      const q=isA?(i===0?'Testing':i===1?'Uncharacteristically':'Fixture '+id):'“This is a test fixture to check a longer prompt on screen.” '+id;
      const cn=isA?'测试'+(i+1):'“这是一段用来测试屏幕上文字排版的示例文本。” '+id;
      const chunk=Math.floor(i/100);
      const item={id,q,cn,level:1+Math.floor(i/(n/5)),sub:'sub'+i%(isA?12:10),types:['test'],strategies:['0','1','2'],chunk};
      if(!isA && i%2===0) item.adapted=true;
      const storage=data[name+'/'+chunk+'.json']??={};
      storage[id]={
        meaning:pair('SECRET definition for '+id+'. This is only a layout test.', '隐藏的解释 '+id+'。这个段落用于测试页面排版。'),
        literal:pair('SECRET literal for '+id, '隐藏的字面翻译 '+id),
        background:pair('SECRET background for '+id+'. This is a longer string to test the reading panel on small screens.', '隐藏的文化背景 '+id+'。这是一段比较长的文字，用于测试小屏幕上的阅读体验。'),
        directions:[1,2,3].map(j=>pair('SECRET direction '+j+' for '+id+'. A second sentence for checking line breaks.', '隐藏的思路 '+j+'。用于测试句子的长度和换行。')),
        pitfall:pair('SECRET misunderstanding '+id, '隐藏的误解 '+id),
        alternative:pair('SECRET alternative '+id, '隐藏的其他说法 '+id),
        credit:pair('SECRET source '+id, '隐藏的出处 '+id)
      };
      return item;
    });
  }
  return Object.fromEntries(Object.entries(data).map(([key,value])=>['data/'+key,value]));
}
module.exports=fixtures;
