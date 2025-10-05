$(document).ready(function() {
  $.getJSON("data.json", function(data) {
    // Create table and caption
    let table = $("<table></table>").addClass("data-table");
    let caption = $("<caption></caption>").text(data.title);
    table.append(caption);

    // Header row
    let header = $("<tr></tr>");
    header.append($("<th></th>").text(data.heading));
    header.append($("<th></th>").text(data.head1));
    header.append($("<th></th>").text(data.head2));
    header.append($("<th></th>").text(data.head3));
    header.append($("<th></th>").text(data.head4));
    table.append(header);

    // Row 1 - Calories
    let row1 = $("<tr></tr>");
    row1.append($("<td></td>").text(data.subheadcal));
    row1.append($("<td></td>").text(data.cal1));
    row1.append($("<td></td>").text(data.cal2));
    row1.append($("<td></td>").text(data.cal3));
    row1.append($("<td></td>").text(data.cal4));
    table.append(row1);

    // Row 2 - Fat
    let row2 = $("<tr></tr>");
    row2.append($("<td></td>").text(data.subheadfat));
    row2.append($("<td></td>").text(data.fat1));
    row2.append($("<td></td>").text(data.fat2));
    row2.append($("<td></td>").text(data.fat3));
    row2.append($("<td></td>").text(data.fat4));
    table.append(row2);

    // Row 3 - Vendor
    let row3 = $("<tr></tr>");
    row3.append($("<td></td>").text(data.subheadven));
    row3.append($("<td></td>").text(data.ven1));
    row3.append($("<td></td>").text(data.ven2));
    row3.append($("<td></td>").text(data.ven3));
    row3.append($("<td></td>").text(data.ven4));
    table.append(row3);

    // Add to page
    $("#table-container").append(table);
  });
});
