export function getProbability(
 rank: number,
 cutoff: number
) {
 const diff = cutoff - rank;

 if (rank <= cutoff)
   return 95;

 if (diff >= -3000)
   return 80;

 if (diff >= -7000)
   return 60;

 if (diff >= -12000)
   return 40;

 return 10;
}
