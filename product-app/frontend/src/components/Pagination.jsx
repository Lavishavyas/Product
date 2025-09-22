import React from 'react';
export default function Pagination({ total, page, limit, onPage, onLimit }){
  const pages = Math.max(1, Math.ceil(total/limit));
  return (
    <div className="pagination">
      <div>
        <button disabled={page<=1} onClick={()=>onPage(page-1)}>Prev</button>
        <span className="page">Page {page} of {pages}</span>
        <button disabled={page>=pages} onClick={()=>onPage(page+1)}>Next</button>
      </div>
      <div>
        <label>Show</label>
        <select value={limit} onChange={e=>onLimit(Number(e.target.value))}>
          <option value={4}>4</option>
          <option value={8}>8</option>
          <option value={12}>12</option>
        </select>
      </div>
    </div>
  );
}