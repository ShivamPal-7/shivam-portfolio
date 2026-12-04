import {
  SiCplusplus,
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiOpencv,
  SiPython,
  SiReact,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import { FiBarChart2, FiCode, FiDatabase, FiGlobe, FiUserCheck } from 'react-icons/fi';

export const TECH_ICONS = {
  'C++': SiCplusplus,
  Python: SiPython,
  Java: FaJava,
  JavaScript: SiJavascript,
  SQL: FiDatabase,
  HTML5: SiHtml5,
  CSS3: SiCss,
  React: SiReact,
  'Node.js': SiNodedotjs,
  Express: SiExpress,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  Git: SiGit,
  GitHub: SiGithub,
  'VS Code': VscVscode,
  Linux: SiLinux,
  OpenCV: SiOpencv,
};

export const FALLBACK_TECH_ICON = FiCode;

export const PROJECT_ICONS = {
  bars: FiBarChart2,
  face: FiUserCheck,
  globe: FiGlobe,
};
