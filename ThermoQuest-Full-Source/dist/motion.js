// Grid cells per second. Movement integrates frame time rather than render count.
export const ROBOT_SPEEDS={reflex:2.1,model:2.25,goal:2.4,utility:2.6};
export function advanceRobot(bot,dt){
 bot.moving=false;if(!bot.target||dt<=0)return 0;
 const dx=bot.target.x-bot.x,dy=bot.target.y-bot.y,distance=Math.hypot(dx,dy);
 const speed=(ROBOT_SPEEDS[bot.kind]??2.2)*(bot.action==='chase'?1.15:1),travel=Math.min(distance,speed*dt);
 if(distance>1e-8){bot.x+=dx/distance*travel;bot.y+=dy/distance*travel;bot.heading=Math.atan2(dx,dy);bot.moving=travel>0;bot.energy=Math.max(0,bot.energy-.035*travel);}
 if(distance-travel<1e-7){bot.x=bot.target.x;bot.y=bot.target.y;bot.target=null;}
 return travel;
}
export function smoothAngle(current,target,dt,rate=14){let diff=Math.atan2(Math.sin(target-current),Math.cos(target-current));return current+diff*(1-Math.exp(-rate*dt));}
