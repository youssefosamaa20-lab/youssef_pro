const salesData = [
  {month:"January",year:"2024",region:"Cairo",category:"Electronics",revenue:186000,profit:43500,orders:148,customer:"Al Noor Trading",date:"2024-01-28",status:"completed"},
  {month:"February",year:"2024",region:"Alexandria",category:"Furniture",revenue:164000,profit:35200,orders:132,customer:"Sarah Mohamed",date:"2024-02-24",status:"completed"},
  {month:"March",year:"2024",region:"Delta",category:"Office Supplies",revenue:192000,profit:39800,orders:156,customer:"Al Amal Group",date:"2024-03-26",status:"pending"},
  {month:"April",year:"2024",region:"Upper Egypt",category:"Electronics",revenue:218000,profit:48900,orders:171,customer:"Ahmed Ali",date:"2024-04-22",status:"completed"},
  {month:"May",year:"2024",region:"Cairo",category:"Furniture",revenue:234000,profit:52800,orders:184,customer:"Pioneers Trading",date:"2024-05-27",status:"completed"},
  {month:"June",year:"2024",region:"Alexandria",category:"Office Supplies",revenue:228000,profit:47100,orders:176,customer:"Nour Eldin",date:"2024-06-25",status:"cancelled"},
  {month:"July",year:"2024",region:"Delta",category:"Electronics",revenue:263000,profit:61800,orders:196,customer:"Modern Tech",date:"2024-07-29",status:"completed"},
  {month:"August",year:"2024",region:"Upper Egypt",category:"Furniture",revenue:251000,profit:55900,orders:188,customer:"Bayan Supplies",date:"2024-08-23",status:"pending"},
  {month:"September",year:"2024",region:"Cairo",category:"Office Supplies",revenue:278000,profit:64600,orders:207,customer:"Al Hayat Office",date:"2024-09-27",status:"completed"},
  {month:"October",year:"2024",region:"Alexandria",category:"Electronics",revenue:302000,profit:73100,orders:224,customer:"El Sharkawy",date:"2024-10-30",status:"completed"},
  {month:"November",year:"2024",region:"Delta",category:"Furniture",revenue:318000,profit:78200,orders:236,customer:"Progress Trading",date:"2024-11-24",status:"completed"},
  {month:"December",year:"2024",region:"Upper Egypt",category:"Office Supplies",revenue:347000,profit:85300,orders:258,customer:"Al Amanah Center",date:"2024-12-29",status:"completed"},
  {month:"January",year:"2023",region:"Cairo",category:"Furniture",revenue:142000,profit:28000,orders:118,customer:"Al Mashreq",date:"2023-01-26",status:"completed"},
  {month:"March",year:"2023",region:"Alexandria",category:"Electronics",revenue:168000,profit:36100,orders:129,customer:"Creativity Academy",date:"2023-03-28",status:"completed"},
  {month:"June",year:"2023",region:"Delta",category:"Office Supplies",revenue:195000,profit:41900,orders:151,customer:"Cairo Group",date:"2023-06-26",status:"completed"},
  {month:"August",year:"2023",region:"Upper Egypt",category:"Furniture",revenue:208000,profit:44800,orders:162,customer:"Nour Trading",date:"2023-08-29",status:"pending"},
  {month:"October",year:"2023",region:"Cairo",category:"Electronics",revenue:221000,profit:47500,orders:170,customer:"Future Company",date:"2023-10-27",status:"completed"},
  {month:"December",year:"2023",region:"Alexandria",category:"Office Supplies",revenue:239000,profit:51600,orders:181,customer:"Business Systems",date:"2023-12-30",status:"completed"}
];

const $ = (selector) => document.querySelector(selector);
const formatNumber = (value) => new Intl.NumberFormat("en-US").format(Math.round(value));
const monthOrder = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function getFilteredData() {
  const year = $("#year-filter").value;
  const region = $("#region-filter").value;
  const category = $("#category-filter").value;
  return salesData.filter(item =>
    (year === "all" || item.year === year) &&
    (region === "all" || item.region === region) &&
    (category === "all" || item.category === category)
  );
}

function render() {
  const data = getFilteredData();
  const revenue = data.reduce((sum, item) => sum + item.revenue, 0);
  const profit = data.reduce((sum, item) => sum + item.profit, 0);
  const orders = data.reduce((sum, item) => sum + item.orders, 0);
  $("#revenue").textContent = `EGP ${formatNumber(revenue)}`;
  $("#profit").textContent = `EGP ${formatNumber(profit)}`;
  $("#orders").textContent = formatNumber(orders);
  $("#margin").textContent = revenue ? `${((profit / revenue) * 100).toFixed(1)}%` : "0%";
  renderLineChart(data);
  renderCategories(data);
  renderRegions(data);
  renderTable(data);
}

function renderLineChart(data) {
  const svg = $("#line-chart");
  const width = 680, height = 230, left = 42, right = 15, top = 12, bottom = 34;
  const chartW = width - left - right, chartH = height - top - bottom;
  const months = monthOrder.filter(month => data.some(item => item.month === month));
  const revenueByMonth = months.map(month => data.filter(d => d.month === month).reduce((s,d) => s+d.revenue,0));
  const profitByMonth = months.map(month => data.filter(d => d.month === month).reduce((s,d) => s+d.profit,0));
  const max = Math.max(...revenueByMonth, 1);
  const stepX = chartW / Math.max(months.length - 1, 1);
  const y = value => top + chartH - (value / max * chartH);
  const x = index => left + index * stepX;
  let grid = "";
  for (let i=0;i<5;i++) {
    const gy = top + i * chartH/4;
    const label = formatNumber(max * (1-i/4));
    grid += `<line x1="${left}" y1="${gy}" x2="${width-right}" y2="${gy}" stroke="#edf0f5" stroke-width="1"/><text x="${width-8}" y="${gy+4}" fill="#9aa4b5" font-size="9" text-anchor="end" direction="ltr">${label}</text>`;
  }
  const points = (values) => values.map((v,i) => `${x(i)},${y(v)}`).join(" ");
  const areaPath = revenueByMonth.length ? `M ${left},${top+chartH} L ${revenueByMonth.map((v,i)=>`${x(i)},${y(v)}`).join(" L ")} L ${x(revenueByMonth.length-1)},${top+chartH} Z` : "";
  let monthLabels = months.map((month,i)=>`<text x="${x(i)}" y="${height-8}" fill="#98a2b3" font-size="9" text-anchor="middle">${month.slice(0,3)}</text>`).join("");
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.innerHTML = `
    <defs><linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3e64db" stop-opacity=".16"/><stop offset="100%" stop-color="#3e64db" stop-opacity="0"/></linearGradient></defs>
    ${grid}${areaPath ? `<path d="${areaPath}" fill="url(#areaFill)"/>`:""}
    ${revenueByMonth.length ? `<polyline points="${points(revenueByMonth)}" fill="none" stroke="#3e64db" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`:""}
    ${profitByMonth.length ? `<polyline points="${points(profitByMonth)}" fill="none" stroke="#5dc3a4" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`:""}
    ${revenueByMonth.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="#fff" stroke="#3e64db" stroke-width="2"/>`).join("")}
    ${profitByMonth.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="#fff" stroke="#5dc3a4" stroke-width="2"/>`).join("")}
    ${monthLabels}`;
}

function renderCategories(data) {
  const categories = ["Furniture","Electronics","Office Supplies"];
  const values = categories.map(category => data.filter(d => d.category === category).reduce((s,d)=>s+d.revenue,0));
  const max = Math.max(...values,1);
  const colors = ["#5476df","#6b58c9","#35a9a0"];
  $("#category-chart").innerHTML = categories.map((name,i)=>`
    <div class="category-item">
      <span class="category-value">${(values[i]/1000).toFixed(0)}k</span>
      <div class="category-bar-track"><div class="category-bar" style="height:${Math.max(values[i]/max*100,3)}%;background:${colors[i]}"></div></div>
      <span class="category-name">${name}</span>
    </div>`).join("");
}

function renderRegions(data) {
  const regions = ["Cairo","Alexandria","Delta","Upper Egypt"];
  const values = regions.map(region => data.filter(d=>d.region===region).reduce((s,d)=>s+d.revenue,0));
  const max = Math.max(...values,1);
  $("#region-list").innerHTML = regions.map((region,i)=>`
    <div class="region-row">
      <strong>${region}</strong>
      <div class="region-track"><div class="region-fill" style="width:${values[i]/max*100}%"></div></div>
      <span class="region-value">EGP ${formatNumber(values[i]/1000)}k</span>
    </div>`).join("");
}

function renderTable(data) {
  const statusText = {completed:"Completed",pending:"Pending",cancelled:"Cancelled"};
  const rows = data.slice(-6).reverse();
  $("#orders-table").innerHTML = rows.map((item,index)=>`
    <tr>
      <td>#NV-${3840-index}</td><td>${item.customer}</td><td>${item.category}</td><td>${item.region}</td>
      <td>${item.date}</td><td>EGP ${formatNumber(item.revenue)}</td>
      <td><span class="status ${item.status}">${statusText[item.status]}</span></td>
    </tr>`).join("") || `<tr><td colspan="7" style="text-align:center;color:var(--muted)">No records match the selected filters</td></tr>`;
}

function exportCsv() {
  const data = getFilteredData();
  const header = ["Month","Year","Region","Category","Revenue","Profit","Orders","Customer","Date","Status"];
  const csv = [header.join(","), ...data.map(d=>[d.month,d.year,d.region,d.category,d.revenue,d.profit,d.orders,d.customer,d.date,d.status].join(","))].join("\n");
  const blob = new Blob(["\ufeff"+csv], {type:"text/csv;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "sales-report.csv"; a.click();
  URL.revokeObjectURL(url);
  const toast = $("#toast"); toast.classList.add("show");
  setTimeout(()=>toast.classList.remove("show"),2200);
}

["#year-filter","#region-filter","#category-filter"].forEach(selector => $(selector).addEventListener("change",render));
$("#clear-filters").addEventListener("click",()=>{["year-filter","region-filter","category-filter"].forEach(id=>{$("#"+id).value="all"});render();});
$("#export-csv").addEventListener("click",exportCsv);
$("#theme-toggle").addEventListener("click",()=>document.body.classList.toggle("dark"));
document.querySelectorAll(".nav-item[data-view]").forEach(button=>{
  button.addEventListener("click",()=>{
    document.querySelectorAll(".nav-item[data-view]").forEach(item=>item.classList.remove("active"));
    button.classList.add("active");
  });
});
render();
