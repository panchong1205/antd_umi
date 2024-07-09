/**
 * components中创建自定义公共组件
 * 命名规范
 * /组件名/index.tsx
 *
 */

const fs = require('fs');

function getFilesAndFoldersInDir(path) {
  const items = fs.readdirSync(path);
  const result = [];
  let str = '';
  items.forEach(item => {
    const itemPath = `${path}/${item}`;
    const stat = fs.statSync(itemPath);
    if (stat.isDirectory()) {
      let data = {
        // 文件夹
        type: 'folder',
        name: item
      }
      result.push(data);
    }
  });
  return result;
}
let list = getFilesAndFoldersInDir('../components');
let content = list.map(item => `import ${item.name} from './${item.name}';`).join('\n');
content += '\n';
content += `export {\n  ${list.map(item => `${item.name},`).join('\n  ')}\n}`
fs.writeFile('./index.tsx', content, err => {
  if (err) {
    console.error(err);
  }
  // file written successfully
});
