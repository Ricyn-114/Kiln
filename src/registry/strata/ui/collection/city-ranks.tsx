"use client";

import * as React from "react";
import { getCoreRowModel, getSortedRowModel, useReactTable, type SortingState } from "@tanstack/react-table";
import { motion, MotionConfig } from "motion/react";

const cities = [
  {name:"Tokyo",visits:3240,change:12.3},
  {name:"Paris",visits:2655,change:-3.7},
  {name:"London",visits:2146,change:5.6},
  {name:"Taipei",visits:1820,change:16.7},
  {name:"Berlin",visits:961,change:-1.4},
];
const columns = ["name","visits","change"].map((id,index) => ({
  id, accessorKey:id, header:["City","Visits","Change"][index], sortDescFirst:index!==0,
}));

export interface CityRanksProps {
  lang?: string;
  accent?: string;
  rows?: typeof cities;
}

export function CityRanks({ accent = "#245cba", rows=cities }: CityRanksProps) {
  const [sorting,onSortingChange]=React.useState<SortingState>([{id:"visits",desc:true}]);
  const table = useReactTable({
    data:rows, columns, state:{sorting}, onSortingChange, getCoreRowModel:getCoreRowModel(),
    getSortedRowModel:getSortedRowModel(), enableSortingRemoval:false, enableMultiSort:false,
  });
  const max=Math.max(1,...rows.map(r=>r.visits));
  return <section className="city-ranks">
    <style>{`
      .city-ranks { container-type:inline-size; isolation:isolate; position:relative; width:100%; height:100%; aspect-ratio:1.5; overflow:hidden; font:500 1rem/1.2 "Inter Variable",sans-serif; }
      .city-ranks * { box-sizing:border-box; }
      .city-ranks :where(button) { background:none; font:inherit; color:inherit; border:0; padding:0; text-align:inherit; cursor:pointer; }
.city-ranks button:focus-visible { outline:2px solid currentColor; outline-offset:-3px; }
      .city-ranks { background:#f1f4f9; color:#192034; }
      .city-ranks .rank-table { margin:4cqw auto; width:89%; max-height:59cqw; overflow:auto; font-size:3.9cqw; font-variant-numeric:tabular-nums; }
      .city-ranks [role=row] { height:9.62cqw; display:grid; grid-template-columns:48% 25% 27%; text-align:right; align-items:center; }
      .city-ranks [role=columnheader] { font-size:3.55cqw; color:#566277; }
      .city-ranks [role=row]>:first-child { text-align:left; }
      .city-ranks [role=cell]:first-child { isolation:isolate; position:relative; line-height:7.55cqw; padding-left:2.2cqw; }
      .city-ranks i { position:absolute; inset:0; z-index:-1; border-left:3px solid; border-radius:1cqw; }
      @media (prefers-reduced-motion:reduce) { .city-ranks * { transition:none!important; animation:none!important; } }
    `}</style>
    <MotionConfig reducedMotion="user">
      <div className="rank-table" role="table" aria-label="Visits by city">
        <div role="row">{table.getFlatHeaders().map(({column})=>{
          const sorted = column.getIsSorted();
          return <div role="columnheader" key={column.id}
            aria-sort={!sorted?"none":sorted==="asc"?"ascending":"descending"}>
            <button type="button" onClick={column.getToggleSortingHandler()}>
              {String(column.columnDef.header)}{sorted==="asc"?" ↑":sorted==="desc"?" ↓":""}
            </button>
          </div>;
        })}</div>
        {table.getRowModel().rows.map(({original:{name,visits,change}})=><motion.div role="row" layout="position" key={name} transition={{duration:.26}}>
          <span role="cell"><i style={{width:100*visits/max+"%",background:"color-mix(in srgb,"+accent+" 14%,transparent)",borderColor:accent}}/>{name}</span>
          <span role="cell">{visits.toLocaleString("en-US")}</span>
          <span role="cell" style={{color:change<0?"#ad4228":"#117864"}}>{change>0?"+":""}{change}%</span>
        </motion.div>)}
      </div>
    </MotionConfig>
  </section>;
}

export default CityRanks;
