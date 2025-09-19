// export function getQuickSortAnimations(array) {
//   const animations = [];
//   if (array.length <= 1) return animations;
//   quickSortHelper(array, 0, array.length - 1, animations);
//   return animations;
// }

// function quickSortHelper(array, low, high, animations) {
//   if (low < high) {
//     const pi = partition(array, low, high, animations);
//     quickSortHelper(array, low, pi - 1, animations);
//     quickSortHelper(array, pi + 1, high, animations);
//   }
// }

// function partition(array, low, high, animations) {
//   const pivot = array[high];
//   let i = low;
//   for (let j = low; j < high; j++) {
//     // Highlight comparison
//     animations.push([j, high]);
//     animations.push([j, high]);
//     if (array[j] < pivot) {
//       // Swap
//       animations.push([i, array[j]]);
//       animations.push([j, array[i]]);
//       [array[i], array[j]] = [array[j], array[i]];
//       i++;
//     }
//   }
//   // Final swap for pivot
//   animations.push([i, array[high]]);
//   animations.push([high, array[i]]);
//   [array[i], array[high]] = [array[high], array[i]];
//   return i;
// }
// export function getMergeSortAnimations(array) {
//   const animations = [];
//   if (array.length <= 1) return array;
//   const auxiliaryArray = array.slice();
//   mergeSortHelper(array, 0, array.length - 1, auxiliaryArray, animations);
//   return animations;
// }

// function mergeSortHelper(
//   mainArray,
//   startIdx,
//   endIdx,
//   auxiliaryArray,
//   animations,
// ) {
//   if (startIdx === endIdx) return;
//   const middleIdx = Math.floor((startIdx + endIdx) / 2);
//   mergeSortHelper(auxiliaryArray, startIdx, middleIdx, mainArray, animations);
//   mergeSortHelper(auxiliaryArray, middleIdx + 1, endIdx, mainArray, animations);
//   doMerge(mainArray, startIdx, middleIdx, endIdx, auxiliaryArray, animations);
// }

// function doMerge(
//   mainArray,
//   startIdx,
//   middleIdx,
//   endIdx,
//   auxiliaryArray,
//   animations,
// ) {
//   let k = startIdx;
//   let i = startIdx;
//   let j = middleIdx + 1;
//   while (i <= middleIdx && j <= endIdx) {
//     // These are the values that we're comparing; we push them once
//     // to change their color.
//     animations.push([i, j]);
//     // These are the values that we're comparing; we push them a second
//     // time to revert their color.
//     animations.push([i, j]);
//     if (auxiliaryArray[i] <= auxiliaryArray[j]) {
//       // We overwrite the value at index k in the original array with the
//       // value at index i in the auxiliary array.
//       animations.push([k, auxiliaryArray[i]]);
//       mainArray[k++] = auxiliaryArray[i++];
//     } else {
//       // We overwrite the value at index k in the original array with the
//       // value at index j in the auxiliary array.
//       animations.push([k, auxiliaryArray[j]]);
//       mainArray[k++] = auxiliaryArray[j++];
//     }
//   }
//   while (i <= middleIdx) {
//     // These are the values that we're comparing; we push them once
//     // to change their color.
//     animations.push([i, i]);
//     // These are the values that we're comparing; we push them a second
//     // time to revert their color.
//     animations.push([i, i]);
//     // We overwrite the value at index k in the original array with the
//     // value at index i in the auxiliary array.
//     animations.push([k, auxiliaryArray[i]]);
//     mainArray[k++] = auxiliaryArray[i++];
//   }
//   while (j <= endIdx) {
//     // These are the values that we're comparing; we push them once
//     // to change their color.
//     animations.push([j, j]);
//     // These are the values that we're comparing; we push them a second
//     // time to revert their color.
//     animations.push([j, j]);
//     // We overwrite the value at index k in the original array with the
//     // value at index j in the auxiliary array.
//     animations.push([k, auxiliaryArray[j]]);
//     mainArray[k++] = auxiliaryArray[j++];
//   }
// }






export function getMergeSortAnimations(array) {
  const animations = [];
  if (array.length <= 1) return animations;
  const auxiliaryArray = array.slice();
  mergeSortHelper(array, 0, array.length - 1, auxiliaryArray, animations);
  return animations;
}

function mergeSortHelper(mainArray, startIdx, endIdx, auxiliaryArray, animations) {
  if (startIdx === endIdx) return;
  const middleIdx = Math.floor((startIdx + endIdx) / 2);
  mergeSortHelper(auxiliaryArray, startIdx, middleIdx, mainArray, animations);
  mergeSortHelper(auxiliaryArray, middleIdx + 1, endIdx, mainArray, animations);
  doMerge(mainArray, startIdx, middleIdx, endIdx, auxiliaryArray, animations);
}

function doMerge(mainArray, startIdx, middleIdx, endIdx, auxiliaryArray, animations) {
  let k = startIdx;
  let i = startIdx;
  let j = middleIdx + 1;
  while (i <= middleIdx && j <= endIdx) {
    animations.push([i, j]);
    animations.push([i, j]);
    if (auxiliaryArray[i] <= auxiliaryArray[j]) {
      animations.push([k, auxiliaryArray[i]]);
      mainArray[k++] = auxiliaryArray[i++];
    } else {
      animations.push([k, auxiliaryArray[j]]);
      mainArray[k++] = auxiliaryArray[j++];
    }
  }
  while (i <= middleIdx) {
    animations.push([i, i]);
    animations.push([i, i]);
    animations.push([k, auxiliaryArray[i]]);
    mainArray[k++] = auxiliaryArray[i++];
  }
  while (j <= endIdx) {
    animations.push([j, j]);
    animations.push([j, j]);
    animations.push([k, auxiliaryArray[j]]);
    mainArray[k++] = auxiliaryArray[j++];
  }
}

export function getQuickSortAnimations(array) {
  const animations = [];
  if (array.length <= 1) return animations;
  quickSortHelper(array, 0, array.length - 1, animations);
  return animations;
}

function quickSortHelper(array, low, high, animations) {
  if (low < high) {
    const pi = partition(array, low, high, animations);
    quickSortHelper(array, low, pi - 1, animations);
    quickSortHelper(array, pi + 1, high, animations);
  }
}

function partition(array, low, high, animations) {
  const pivot = array[high];
  let i = low;
  for (let j = low; j < high; j++) {
    animations.push([j, high]);
    animations.push([j, high]);
    if (array[j] < pivot) {
      animations.push([i, array[j]]);
      animations.push([j, array[i]]);
      [array[i], array[j]] = [array[j], array[i]];
      i++;
    }
  }
  animations.push([i, array[high]]);
  animations.push([high, array[i]]);
  [array[i], array[high]] = [array[high], array[i]];
  return i;
}

// ...existing code for heap, bubble, insertion, selection...


export function getHeapSortAnimations(array) {
  const animations = [];
  const n = array.length;

  // Build heap (rearrange array)
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(array, n, i, animations);
  }

  // One by one extract elements
  for (let i = n - 1; i > 0; i--) {
    // Swap
    animations.push([0, array[i]]);
    animations.push([i, array[0]]);
    [array[0], array[i]] = [array[i], array[0]];
    heapify(array, i, 0, animations);
  }
  return animations;
}

function heapify(array, n, i, animations) {
  let largest = i;
  let l = 2 * i + 1;
  let r = 2 * i + 2;

  if (l < n && array[l] > array[largest]) largest = l;
  if (r < n && array[r] > array[largest]) largest = r;

  if (largest !== i) {
    // Swap
    animations.push([i, array[largest]]);
    animations.push([largest, array[i]]);
    [array[i], array[largest]] = [array[largest], array[i]];
    heapify(array, n, largest, animations);
  }
}

export function getBubbleSortAnimations(array) {
  const animations = [];
  let n = array.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      // Compare
      animations.push([j, j + 1]);
      animations.push([j, j + 1]);
      if (array[j] > array[j + 1]) {
        // Swap
        animations.push([j, array[j + 1]]);
        animations.push([j + 1, array[j]]);
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
      }
    }
  }
  return animations;
}

export function getInsertionSortAnimations(array) {
  const animations = [];
  let n = array.length;
  for (let i = 1; i < n; i++) {
    let key = array[i];
    let j = i - 1;
    // Compare
    animations.push([i, j]);
    animations.push([i, j]);
    while (j >= 0 && array[j] > key) {
      // Move
      animations.push([j + 1, array[j]]);
      array[j + 1] = array[j];
      j = j - 1;
      if (j >= 0) {
        animations.push([i, j]);
        animations.push([i, j]);
      }
    }
    animations.push([j + 1, key]);
    array[j + 1] = key;
  }
  return animations;
}

export function getSelectionSortAnimations(array) {
  const animations = [];
  let n = array.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      // Compare
      animations.push([minIdx, j]);
      animations.push([minIdx, j]);
      if (array[j] < array[minIdx]) {
        minIdx = j;
      }
    }
    // Swap
    animations.push([i, array[minIdx]]);
    animations.push([minIdx, array[i]]);
    [array[i], array[minIdx]] = [array[minIdx], array[i]];
  }
  return animations;
}

// ...existing code...



