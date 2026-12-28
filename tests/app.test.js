const test=require('node:test'),assert=require('node:assert'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'www/index.html'),'utf8');
const src=html.slice(html.indexOf('function parse'),html.indexOf('let chain'));
const parse=new Function('local',src+';return parse')(ms=>new Date(ms).toISOString());

test('splits a meeting and a promise',()=>{
  const r=parse('بكرة الساعة ١١ عندي اجتماع مع أحمد ووعدته أبعت له عرض السعر يوم الخميس');
  assert.deepStrictEqual(r.map(x=>x.type),['موعد','وعد']);
  assert.ok(r.every(x=>x.due));
});
test('no time mentioned means no due date',()=>{
  assert.strictEqual(parse('أراجع العقد')[0].due,null);
});
test('manifest icons exist',()=>{
  const m=require(path.join(root,'www/manifest.json'));
  for(const i of m.icons) assert.ok(fs.existsSync(path.join(root,'www',i.src)));
});
