const salesData = [
  {month:"يناير",year:"2024",region:"القاهرة",category:"إلكترونيات",revenue:186000,profit:43500,orders:148,customer:"شركة النور",date:"2024-01-28",status:"completed"},
  {month:"فبراير",year:"2024",region:"الإسكندرية",category:"أثاث",revenue:164000,profit:35200,orders:132,customer:"سارة محمد",date:"2024-02-24",status:"completed"},
  {month:"مارس",year:"2024",region:"الدلتا",category:"مستلزمات مكتبية",revenue:192000,profit:39800,orders:156,customer:"مؤسسة الأمل",date:"2024-03-26",status:"pending"},
  {month:"أبريل",year:"2024",region:"الصعيد",category:"إلكترونيات",revenue:218000,profit:48900,orders:171,customer:"أحمد علي",date:"2024-04-22",status:"completed"},
  {month:"مايو",year:"2024",region:"القاهرة",category:"أثاث",revenue:234000,profit:52800,orders:184,customer:"رواد التجارة",date:"2024-05-27",status:"completed"},
  {month:"يونيو",year:"2024",region:"الإسكندرية",category:"مستلزمات مكتبية",revenue:228000,profit:47100,orders:176,customer:"نور الدين",date:"2024-06-25",status:"cancelled"},
  {month:"يوليو",year:"2024",region:"الدلتا",category:"إلكترونيات",revenue:263000,profit:61800,orders:196,customer:"التقنية الحديثة",date:"2024-07-29",status:"completed"},
  {month:"أغسطس",year:"2024",region:"الصعيد",category:"أثاث",revenue:251000,profit:55900,orders:188,customer:"بيان للتوريدات",date:"2024-08-23",status:"pending"},
  {month:"سبتمبر",year:"2024",region:"القاهرة",category:"مستلزمات مكتبية",revenue:278000,profit:64600,orders:207,customer:"مكتب الحياة",date:"2024-09-27",status:"completed"},
  {month:"أكتوبر",year:"2024",region:"الإسكندرية",category:"إلكترونيات",revenue:302000,profit:73100,orders:224,customer:"الشرقاوي",date:"2024-10-30",status:"completed"},
  {month:"نوفمبر",year:"2024",region:"الدلتا",category:"أثاث",revenue:318000,profit:78200,orders:236,customer:"التقدم للتجارة",date:"2024-11-24",status:"completed"},
  {month:"ديسمبر",year:"2024",region:"الصعيد",category:"مستلزمات مكتبية",revenue:347000,profit:85300,orders:258,customer:"مركز الأمانة",date:"2024-12-29",status:"completed"},
  {month:"يناير",year:"2023",region:"القاهرة",category:"أثاث",revenue:142000,profit:28000,orders:118,customer:"المشرق",date:"2023-01-26",status:"completed"},
  {month:"مارس",year:"2023",region:"الإسكندرية",category:"إلكترونيات",revenue:168000,profit:36100,orders:129,customer:"أكاديمية الإبداع",date:"2023-03-28",status:"completed"},
  {month:"يونيو",year:"2023",region:"الدلتا",category:"مستلزمات مكتبية",revenue:195000,profit:41900,orders:151,customer:"مجموعة القاهرة",date:"2023-06-26",status:"completed"},
  {month:"أغسطس",year:"2023",region:"الصعيد",category:"أثاث",revenue:208000,profit:44800,orders:162,customer:"نور التجارية",date:"2023-08-29",status:"pending"},
  {month:"أكتوبر",year:"2023",region:"القاهرة",category:"إلكترونيات",revenue:221000,profit:47500,orders:170,customer:"شركة المستقبل",date:"2023-10-27",status:"completed"},
  {month:"ديسمبر",year:"2023",region:"الإسكندرية",category:"مستلزمات مكتبية",revenue:239000,profit:51600,orders:181,customer:"نظام الأعمال",date:"2023-12-30",status:"completed"}
];

const $ = (selector) => document.querySelector(selector);
const formatNumber = (value) => new Intl.NumberFormat("en-US").format(Math.round(value));
const monthOrder = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];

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
  $("#revenue").textContent = `${formatNumber(revenue)} ج.م`;
  $("#profit").textContent = `${formatNumber(profit)} ج.م`;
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
  const categories = ["أثاث","إلكترونيات","مستلزمات مكتبية"];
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
  const regions = ["القاهرة","الإسكندرية","الدلتا","الصعيد"];
  const values = regions.map(region => data.filter(d=>d.region===region).reduce((s,d)=>s+d.revenue,0));
  const max = Math.max(...values,1);
  $("#region-list").innerHTML = regions.map((region,i)=>`
    <div class="region-row">
      <strong>${region}</strong>
      <div class="region-track"><div class="region-fill" style="width:${values[i]/max*100}%"></div></div>
      <span class="region-value">${formatNumber(values[i]/1000)}k ج.م</span>
    </div>`).join("");
}

function renderTable(data) {
  const statusText = {completed:"مكتمل",pending:"قيد التنفيذ",cancelled:"ملغي"};
  const rows = data.slice(-6).reverse();
  $("#orders-table").innerHTML = rows.map((item,index)=>`
    <tr>
      <td>#NV-${3840-index}</td><td>${item.customer}</td><td>${item.category}</td><td>${item.region}</td>
      <td>${item.date}</td><td>${formatNumber(item.revenue)} ج.م</td>
      <td><span class="status ${item.status}">${statusText[item.status]}</span></td>
    </tr>`).join("") || `<tr><td colspan="7" style="text-align:center;color:var(--muted)">لا توجد بيانات مطابقة للفلاتر</td></tr>`;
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
