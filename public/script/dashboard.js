fetch("/admin/charts/sales")
  .then((res) => res.json())

  .then((data) => {
    new Chart(
      document.getElementById("salesChart"),

      {
        type: "line",

        data: {
          labels: data.map((d) => d.createdAt),

          datasets: [
            {
              label: "Sales",

              data: data.map((d) => d.totalAmount),
            },
          ],
        },
      },
    );
  });
