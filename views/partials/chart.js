<canvas id="salesChart"></canvas>

<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

<canvas id="salesChart"></canvas>

<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<script src="/js/dashboardCharts.js"></script>



const ctx =
document.getElementById(
'salesChart'
);

new Chart(ctx, {

type: 'line',

data: {

labels: salesLabels,

datasets: [{
label: 'Revenue',
data: salesValues
}]

}

});



const ctx =
document
.getElementById("salesChart");

new Chart(ctx,{
 type:"line",
 data:{
   labels,
   datasets:[
   {
      label:"Sales",
      data:sales
   }]
 }
});

