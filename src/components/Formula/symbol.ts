import frac from './img/frac.png';
import abs from './img/abs.png';
import bracket from './img/bracket.png';
import square from './img/square.png';
import square_n from './img/square_n.png';
import corner_mark from './img/corner_mark.png';
import square_root from './img/square_root.png';
import square_root_n from './img/square_root_n.png';

// 符号 对应的katex符号
export const formulaSymbols = ["+", "-", "\\times", "\\div", "\\pm", "=", "\\neq", ">", "<", "\\ge", "\\leq", "\\sim", "\\cong", "\\Delta", "\\perp", "//", "\\angle", "\\pi", "%", "°", "'", "″"];
// 公式结构
export const formulaStructure = ['\\frac{}{}', '\\left|\\right|', '\\left(\\right)', '^2', '^{}', '_{}', '\\sqrt{}', '\\sqrt[]{}'];
export const formulaStructureText = [frac, abs, bracket, square, square_n, corner_mark, square_root, square_root_n];
export const symbolsKey = ["+", "-", "×", "÷", "±", "=", "≠", ">", "<", "≥", "≤", "～", "≌", "△", "⊥", "//", "∠", "π", "%", "°", "′", "″"];
