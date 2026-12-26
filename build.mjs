import { cpSync, mkdirSync, existsSync, rmSync } from 'node:fs';
rmSync('dist',{recursive:true,force:true});
mkdirSync('dist/vendor',{recursive:true});
for (const path of ['index.html','play.html','assets','engine','data','story','v3-art.css','v3-art.js','tests']) {
  if (existsSync(path)) cpSync(path,'dist/'+path,{recursive:true});
}
cpSync('node_modules/@supabase/supabase-js/dist/umd/supabase.js','dist/vendor/supabase.js');
cpSync('node_modules/@supabase/supabase-js/LICENSE','dist/vendor/supabase-LICENSE.txt');
