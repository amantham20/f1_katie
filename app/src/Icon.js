// Icon.js — geometric, stroke-based icon set (react-native-svg port)
import React from 'react';
import Svg, { Path, Rect, Line, Circle, G } from 'react-native-svg';

export default function Icon({ name, size = 22, color = '#fff', stroke = 2, fill = 'none', style }) {
  const p = { fill: 'none', stroke: color, strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const paths = {
    news: <><Rect x="3.5" y="4.5" width="17" height="15" rx="2" {...p} /><Line x1="7" y1="9" x2="13" y2="9" {...p} /><Line x1="7" y1="12.5" x2="17" y2="12.5" {...p} /><Line x1="7" y1="16" x2="17" y2="16" {...p} /></>,
    kitchen: <><Path d="M7 3v7a3 3 0 0 0 6 0V3" {...p} /><Line x1="10" y1="10" x2="10" y2="21" {...p} /><Path d="M17 3c-1.5 0-2.5 2-2.5 5s1 4 2.5 4v9" {...p} /></>,
    passport: <><Rect x="5" y="3" width="14" height="18" rx="2" {...p} /><Circle cx="12" cy="10" r="3" {...p} /><Line x1="9" y1="16.5" x2="15" y2="16.5" {...p} /></>,
    play: <><Circle cx="12" cy="12" r="8.5" {...p} /><Path d="M10 8.5l5 3.5-5 3.5z" fill={color} stroke="none" /></>,
    flag: <><Line x1="6" y1="3" x2="6" y2="21" {...p} /><Path d="M6 4h11l-2 3 2 3H6" {...p} /></>,
    clock: <><Circle cx="12" cy="12" r="8.5" {...p} /><Path d="M12 7.5V12l3 2" {...p} /></>,
    bookmark: <Path d="M7 4h10v16l-5-3.5L7 20z" {...p} fill={fill} />,
    chevron: <Path d="M9 5l7 7-7 7" {...p} />,
    back: <Path d="M15 5l-7 7 7 7" {...p} />,
    check: <Path d="M5 12.5l4.5 4.5L19 7" {...p} />,
    plus: <><Line x1="12" y1="6" x2="12" y2="18" {...p} /><Line x1="6" y1="12" x2="18" y2="12" {...p} /></>,
    search: <><Circle cx="11" cy="11" r="6.5" {...p} /><Line x1="16" y1="16" x2="20.5" y2="20.5" {...p} /></>,
    trophy: <><Path d="M8 4h8v4a4 4 0 0 1-8 0z" {...p} /><Path d="M8 5H5v2a3 3 0 0 0 3 3M16 5h3v2a3 3 0 0 1-3 3" {...p} /><Line x1="12" y1="12" x2="12" y2="16" {...p} /><Line x1="8.5" y1="20" x2="15.5" y2="20" {...p} /><Line x1="10" y1="20" x2="10" y2="16.5" {...p} /><Line x1="14" y1="20" x2="14" y2="16.5" {...p} /></>,
    location: <><Path d="M12 21c4-4.5 6-8 6-11a6 6 0 0 0-12 0c0 3 2 6.5 6 11z" {...p} /><Circle cx="12" cy="10" r="2.3" {...p} /></>,
    calendar: <><Rect x="4" y="5.5" width="16" height="15" rx="2" {...p} /><Line x1="4" y1="10" x2="20" y2="10" {...p} /><Line x1="8.5" y1="3.5" x2="8.5" y2="7" {...p} /><Line x1="15.5" y1="3.5" x2="15.5" y2="7" {...p} /></>,
    share: <><Circle cx="6" cy="12" r="2.5" {...p} /><Circle cx="17" cy="6" r="2.5" {...p} /><Circle cx="17" cy="18" r="2.5" {...p} /><Line x1="8.2" y1="10.8" x2="14.8" y2="7.2" {...p} /><Line x1="8.2" y1="13.2" x2="14.8" y2="16.8" {...p} /></>,
    sparkle: <Path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" {...p} fill={fill} />,
    grid: <><Rect x="4" y="4" width="7" height="7" rx="1.4" {...p} /><Rect x="13" y="4" width="7" height="7" rx="1.4" {...p} /><Rect x="4" y="13" width="7" height="7" rx="1.4" {...p} /><Rect x="13" y="13" width="7" height="7" rx="1.4" {...p} /></>,
    list: <><Line x1="8" y1="7" x2="20" y2="7" {...p} /><Line x1="8" y1="12" x2="20" y2="12" {...p} /><Line x1="8" y1="17" x2="20" y2="17" {...p} /><Circle cx="4.5" cy="7" r="1" fill={color} stroke="none" /><Circle cx="4.5" cy="12" r="1" fill={color} stroke="none" /><Circle cx="4.5" cy="17" r="1" fill={color} stroke="none" /></>,
    target: <><Circle cx="12" cy="12" r="8.5" {...p} /><Circle cx="12" cy="12" r="4.5" {...p} /><Circle cx="12" cy="12" r="1" fill={color} stroke="none" /></>,
    timer: <><Circle cx="12" cy="13" r="7.5" {...p} /><Line x1="12" y1="13" x2="12" y2="9" {...p} /><Line x1="9.5" y1="3" x2="14.5" y2="3" {...p} /></>,
    arrow: <><Line x1="5" y1="12" x2="19" y2="12" {...p} /><Path d="M13 6l6 6-6 6" {...p} /></>,
    user: <><Circle cx="12" cy="8.5" r="4" {...p} /><Path d="M4.5 20c0-3.6 3.4-6 7.5-6s7.5 2.4 7.5 6" {...p} /></>,
    users: <><Circle cx="9" cy="8.5" r="3.4" {...p} /><Path d="M3 19c0-3 2.7-5 6-5s6 2 6 5" {...p} /><Path d="M16 6.2a3.4 3.4 0 0 1 0 6.6M17.5 19c0-2.4-1-4-2.6-4.6" {...p} /></>,
    heart: <Path d="M12 20s-7-4.4-9.2-9C1.3 8 3 4.6 6.3 4.6c2 0 3.2 1.2 3.7 2.4.5-1.2 1.7-2.4 3.7-2.4 3.3 0 5 3.4 3.5 6.4C19 15.6 12 20 12 20z" {...p} fill={fill} />,
    comment: <Path d="M4.5 5.5h15v10h-9l-4 3.5v-3.5h-2z" {...p} fill={fill} />,
    camera: <><Path d="M3.5 8h3l1.5-2.2h6L15.5 8h3a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 18.5 19h-13A1.5 1.5 0 0 1 4 17.5v-8A1.5 1.5 0 0 1 5.5 8" {...p} /><Circle cx="12" cy="13" r="3.4" {...p} /></>,
    image: <><Rect x="3.5" y="5" width="17" height="14" rx="2" {...p} /><Circle cx="8.5" cy="10" r="1.7" {...p} /><Path d="M4 17l4.5-4 3 2.5 3.5-3.5 4.5 4.5" {...p} /></>,
    map: <><Path d="M9 4.5L4 6.5v13l5-2 6 2 5-2v-13l-5 2-6-2z" {...p} /><Line x1="9" y1="4.5" x2="9" y2="17" {...p} /><Line x1="15" y1="6.5" x2="15" y2="19" {...p} /></>,
    wheel: <><Circle cx="12" cy="12" r="8.5" {...p} /><Circle cx="12" cy="12" r="3.4" {...p} /><Line x1="12" y1="3.5" x2="12" y2="8.6" {...p} /><Line x1="12" y1="15.4" x2="12" y2="20.5" {...p} /><Line x1="3.5" y1="12" x2="8.6" y2="12" {...p} /><Line x1="15.4" y1="12" x2="20.5" y2="12" {...p} /></>,
    wrench: <Path d="M14.5 6.5a3.8 3.8 0 0 0 4.8 4.8L21 13l-7.5 7.5a2.1 2.1 0 0 1-3-3L18 10l-3.5-3.5z" {...p} />,
    car: <><Path d="M3 14l1.8-4.5A2 2 0 0 1 6.7 8h8.6a2 2 0 0 1 1.9 1.3L19 14M3 14h18v3.5h-2.5M3 14v3.5h2.5M5.5 17.5h13" {...p} /><Circle cx="7.5" cy="17.5" r="1.6" {...p} /><Circle cx="16.5" cy="17.5" r="1.6" {...p} /></>,
    bolt: <Path d="M13 3L5 13h5l-1 8 8-10h-5l1-8z" {...p} fill={fill} />,
    star: <Path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z" {...p} fill={fill} />,
    medal: <><Circle cx="12" cy="14" r="5.5" {...p} /><Path d="M8.5 9L6 3.5h4L12 7l2-3.5h4L15.5 9" {...p} /><Path d="M12 11.5l1 2 2.2.2-1.6 1.5.5 2.1-2.1-1.1-2.1 1.1.5-2.1L8.3 13.7l2.2-.2z" {...p} fill={fill} /></>,
    fire: <Path d="M12 3c1 3-1.5 4.5-1.5 7 0 1-.7 1.8-1.7 1.8-1.2 0-1.8-1-1.8-1.8C5 12 5 14 5 15a7 7 0 0 0 14 0c0-3.5-2.5-5.5-3.5-8-.8 1.5-2 1.8-2.8 1-1-.9 0-3-0.7-5z" {...p} fill={fill} />,
    poll: <><Line x1="6" y1="20" x2="6" y2="12" {...p} /><Line x1="12" y1="20" x2="12" y2="5" {...p} /><Line x1="18" y1="20" x2="18" y2="9" {...p} /></>,
    cloud: <><Path d="M7 18a4 4 0 0 1-.5-8A5 5 0 0 1 16 9.5a3.5 3.5 0 0 1 .5 8.5z" {...p} /></>,
    sun: <><Circle cx="12" cy="12" r="4" {...p} /><Line x1="12" y1="2.5" x2="12" y2="5" {...p} /><Line x1="12" y1="19" x2="12" y2="21.5" {...p} /><Line x1="4.2" y1="4.2" x2="6" y2="6" {...p} /><Line x1="18" y1="18" x2="19.8" y2="19.8" {...p} /><Line x1="2.5" y1="12" x2="5" y2="12" {...p} /><Line x1="19" y1="12" x2="21.5" y2="12" {...p} /><Line x1="4.2" y1="19.8" x2="6" y2="18" {...p} /><Line x1="18" y1="6" x2="19.8" y2="4.2" {...p} /></>,
    upload: <><Path d="M12 16V4.5M7.5 9L12 4.5 16.5 9" {...p} /><Path d="M5 16v2.5a1.5 1.5 0 0 0 1.5 1.5h11a1.5 1.5 0 0 0 1.5-1.5V16" {...p} /></>,
    edit: <><Path d="M5 19l-1 1 1-4L16 5l3 3L8 19z" {...p} /><Line x1="14" y1="7" x2="17" y2="10" {...p} /></>,
    palette: <><Path d="M12 3.5a8.5 8.5 0 0 0 0 17c1.4 0 2-1 2-2 0-1.3-1-1.6-1-2.6 0-.8.7-1.4 1.5-1.4H17a3.5 3.5 0 0 0 3.5-3.7C20.2 6.4 16.5 3.5 12 3.5z" {...p} /><Circle cx="8" cy="11" r="1" fill={color} stroke="none" /><Circle cx="12" cy="8" r="1" fill={color} stroke="none" /><Circle cx="16" cy="10.5" r="1" fill={color} stroke="none" /></>,
    blocks: <><Rect x="4" y="4" width="7" height="7" rx="1.4" {...p} /><Circle cx="6.2" cy="3.4" r="0.9" {...p} /><Circle cx="8.8" cy="3.4" r="0.9" {...p} /><Rect x="13" y="13" width="7" height="7" rx="1.4" {...p} /><Rect x="4" y="13" width="7" height="7" rx="1.4" {...p} /></>,
    book: <><Path d="M5 4.5h9a3 3 0 0 1 3 3V20a2.5 2.5 0 0 0-2.5-2.5H5z" {...p} /><Line x1="5" y1="4.5" x2="5" y2="17.5" {...p} /></>,
    eye: <><Path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" {...p} /><Circle cx="12" cy="12" r="2.8" {...p} /></>,
    ticket: <><Path d="M4 7.5A1.5 1.5 0 0 1 5.5 6h13A1.5 1.5 0 0 1 20 7.5v2a2 2 0 0 0 0 5v2a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 16.5v-2a2 2 0 0 0 0-5z" {...p} /><Line x1="13" y1="6" x2="13" y2="18" strokeDasharray="2 2.4" {...p} /></>,
    checkFlag: <><Rect x="4.5" y="4.5" width="15" height="11" rx="1" {...p} /><Line x1="6" y1="16" x2="6" y2="21" {...p} /><Path d="M4.5 7.5h3.7v2.7H4.5zM12 7.5h3.7v2.7H12zM8.2 10.2h3.8v2.7H8.2zM15.7 10.2h3.8v2.7" fill={color} stroke="none" opacity={0.85} /></>,
    gear: <><Circle cx="12" cy="12" r="3" {...p} /><Path d="M12 2.5l1.4 2.3 2.6-.5.6 2.6 2.4 1.1-1 2.5 1 2.5-2.4 1.1-.6 2.6-2.6-.5L12 21.5l-1.4-2.3-2.6.5-.6-2.6-2.4-1.1 1-2.5-1-2.5 2.4-1.1.6-2.6 2.6.5z" {...p} /></>,
  };
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" style={style}>
      <G>{paths[name] || null}</G>
    </Svg>
  );
}
