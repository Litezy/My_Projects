document.getElementById('calculate').addEventListener('click', function () {
  var list = document.getElementById('main-input').value;
  list = list.replaceAll(' ', '');
  list = list.split(',');

  list = list.map((item, index) => {
    return parseInt(item);
  })

  var operator = document.getElementById('operator').value;

  switch (operator) { 
      case 'sum':
          var sum = 0;
          for (var i = 0; i < list.length; i++) {
            sum += parseInt(list[i]);
          }
          document.getElementById('output').innerHTML = sum;
          break;
      case 'average':
          var sum = 0;
          for (var i = 0; i < list.length; i++) {
            sum += parseInt(list[i]);
          }
          document.getElementById('output').innerHTML = sum / list.length;
          break;
      case 'min':
          var min = list[0];
          for (var i = 0; i < list.length; i++) {
            if (list[i] < min) {
              min = list[i];
            }
          }
          document.getElementById('output').innerHTML = min;
          break;
      case 'max':
          var max = list[0];
          for (var i = 0; i < list.length; i++) {
            if (list[i] > max) {
              max = list[i];
            }
          }
          document.getElementById('output').innerHTML = max;
          break;
      case 'median':
          // sort list
    for (var i = 0; i < list.length; i++) {
      for (var j = 0; j < list.length; j++) {
        if (list[i] < list[j]) {
          var temp = list[i];
          list[i] = list[j];
          list[j] = temp;
        }
      }
    }
    // get median
    var median = 0;
    if (list.length % 2 == 0) {
      median = (list[list.length / 2] + list[(list.length / 2) - 1]) / 2;
    } else {
      median = list[Math.floor(list.length / 2)];
    }
    document.getElementById('output').innerHTML = median;
    break;


    case 'mode':
      var count = {};
      for (var i = 0; i < list.length; i++) {
        var num = parseInt(list[i]);
        if (count[num]) {
          count[num]++;
        } else {
          count[num] = 1;
        }
      }
      var modes = [];
      var maxCount = 0;
      for (var num in count) {
        if (count.hasOwnProperty(num)) {
          if (count[num] > maxCount) {
            modes = [num];
            maxCount = count[num];
          } else if (count[num] === maxCount) {
            modes.push(num);
          }
        }
      }
      if (modes.length === list.length) {
        document.getElementById('output').innerHTML = 'No mode found (all numbers occured once)';
      } else {
        document.getElementById('output').innerHTML =  modes.join(', ');
      }
      break;

      case 'range':
          var min = list[0];
    var max = list[0];
    for (var i = 0; i < list.length; i++) {
      if (list[i] < min) {
        min = list[i];
      }
      if (list[i] > max) {
        max = list[i];
      }
    }
    document.getElementById('output').innerHTML = max - min;
    break;
  
      default:
          document.getElementById('output').innerHTML = 'Invalid operator';
    break
    }

})