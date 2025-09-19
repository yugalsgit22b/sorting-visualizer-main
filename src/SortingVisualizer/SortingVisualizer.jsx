











// import React from 'react';
// import {
//   getMergeSortAnimations,
//   getQuickSortAnimations,
// } from '../sortingAlgorithms/sortingAlgorithms.js';
// import './SortingVisualizer.css';

// const PRIMARY_COLOR = '#4e8cff';
// const SECONDARY_COLOR = 'red';

// export default class SortingVisualizer extends React.Component {
//   constructor(props) {
//     super(props);

//     this.state = {
//       array: [],
//       arraySize: 50,
//       animationSpeed: 50,
//     };
//   }

//   componentDidMount() {
//     this.resetArray();
//   }

//   resetArray() {
//     const array = [];
//     for (let i = 0; i < this.state.arraySize; i++) {
//       array.push(randomIntFromInterval(10, 400));
//     }
//     this.setState({ array });
//   }

//   handleArraySizeChange = (e) => {
//     this.setState({ arraySize: Number(e.target.value) }, () => this.resetArray());
//   };

//   handleSpeedChange = (e) => {
//     this.setState({ animationSpeed: Number(e.target.value) });
//   };

//   mergeSort() {
//     const animations = getMergeSortAnimations(this.state.array.slice());
//     for (let i = 0; i < animations.length; i++) {
//       const arrayBars = document.getElementsByClassName('array-bar');
//       const isColorChange = i % 3 !== 2;
//       if (isColorChange) {
//         const [barOneIdx, barTwoIdx] = animations[i];
//         setTimeout(() => {
//           if (arrayBars[barOneIdx] && arrayBars[barTwoIdx]) {
//             arrayBars[barOneIdx].style.backgroundColor = i % 3 === 0 ? SECONDARY_COLOR : PRIMARY_COLOR;
//             arrayBars[barTwoIdx].style.backgroundColor = i % 3 === 0 ? SECONDARY_COLOR : PRIMARY_COLOR;
//           }
//         }, i * this.state.animationSpeed);
//       } else {
//         setTimeout(() => {
//           const [barOneIdx, newHeight] = animations[i];
//           if (arrayBars[barOneIdx]) {
//             arrayBars[barOneIdx].style.height = `${newHeight}px`;
//             // Update bar value text
//             const valueSpan = arrayBars[barOneIdx].querySelector('.bar-value');
//             if (valueSpan) valueSpan.textContent = newHeight;
//           }
//         }, i * this.state.animationSpeed);
//       }
//     }
//     // Update array in state after animation
//     setTimeout(() => {
//       const sortedArray = this.state.array.slice().sort((a, b) => a - b);
//       this.setState({ array: sortedArray });
//     }, animations.length * this.state.animationSpeed);
//   }

//   quickSort() {
//     const animations = getQuickSortAnimations(this.state.array.slice());
//     for (let i = 0; i < animations.length; i++) {
//       const arrayBars = document.getElementsByClassName('array-bar');
//       // Color change for comparison
//       if (i % 4 === 0 || i % 4 === 1) {
//         const [barOneIdx, barTwoIdx] = animations[i];
//         setTimeout(() => {
//           if (arrayBars[barOneIdx] && arrayBars[barTwoIdx]) {
//             arrayBars[barOneIdx].style.backgroundColor = i % 4 === 0 ? SECONDARY_COLOR : PRIMARY_COLOR;
//             arrayBars[barTwoIdx].style.backgroundColor = i % 4 === 0 ? SECONDARY_COLOR : PRIMARY_COLOR;
//           }
//         }, i * this.state.animationSpeed);
//       } else {
//         // Height change for swap
//         setTimeout(() => {
//           const [barIdx, newHeight] = animations[i];
//           if (arrayBars[barIdx]) {
//             arrayBars[barIdx].style.height = `${newHeight}px`;
//             // Update bar value text
//             const valueSpan = arrayBars[barIdx].querySelector('.bar-value');
//             if (valueSpan) valueSpan.textContent = newHeight;
//           }
//         }, i * this.state.animationSpeed);
//       }
//     }
//     // Update array in state after animation
//     setTimeout(() => {
//       const sortedArray = this.state.array.slice().sort((a, b) => a - b);
//       this.setState({ array: sortedArray });
//     }, animations.length * this.state.animationSpeed);
//   }

//   heapSort() {
//     // To be implemented
//   }

//   bubbleSort() {
//     // To be implemented
//   }

//   render() {
//     const { array, arraySize, animationSpeed } = this.state;

//     return (
//       <div>
//         <div className="navbar">
//           <button className="nav-btn" onClick={() => this.resetArray()}>
//             Generate New Array
//           </button>
//           <div className="slider-container">
//             <span>Change Array Size & Sorting Speed</span>
//             <input
//               type="range"
//               min={10}
//               max={200}
//               value={arraySize}
//               onChange={this.handleArraySizeChange}
//               className="slider"
//             />
//             <input
//               type="range"
//               min={1}
//               max={100}
//               value={animationSpeed}
//               onChange={this.handleSpeedChange}
//               className="slider"
//               style={{ marginLeft: '10px' }}
//             />
//           </div>
//           <button className="nav-btn" onClick={() => this.mergeSort()}>
//             Merge Sort
//           </button>
//           <button className="nav-btn" onClick={() => this.quickSort()}>
//             Quick Sort
//           </button>
//           <button className="nav-btn" onClick={() => this.heapSort()}>
//             Heap Sort
//           </button>
//           <button className="nav-btn" onClick={() => this.bubbleSort()}>
//             Bubble Sort
//           </button>
//         </div>
//         <div className="array-container">
//           {array.map((value, idx) => (
//             <div
//               className="array-bar"
//               key={idx}
//               style={{
//                 backgroundColor: PRIMARY_COLOR,
//                 height: `${value}px`,
//                 width: `${Math.max(2, 600 / arraySize)}px`,
//               }}
//             >
//               <span className="bar-value">{value}</span>
//             </div>
//           ))}
//         </div>
//       </div>
//     );
//   }
// }

// function randomIntFromInterval(min, max) {
//   return Math.floor(Math.random() * (max - min + 1) + min);
// }










import React from 'react';
import {
  getMergeSortAnimations,
  getQuickSortAnimations,
  getHeapSortAnimations,
  getBubbleSortAnimations,
  getInsertionSortAnimations,
  getSelectionSortAnimations,
} from '../sortingAlgorithms/sortingAlgorithms.js';
import './SortingVisualizer.css';

const PRIMARY_COLOR = '#4e8cff';
const SECONDARY_COLOR = 'red';

export default class SortingVisualizer extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      array: [],
      arraySize: 50,
      animationSpeed: 50,
    };
  }

  componentDidMount() {
    this.resetArray();
  }

  resetArray() {
    const array = [];
    for (let i = 0; i < this.state.arraySize; i++) {
      array.push(randomIntFromInterval(10, 400));
    }
    this.setState({ array });
  }

  handleArraySizeChange = (e) => {
    this.setState({ arraySize: Number(e.target.value) }, () => this.resetArray());
  };

  handleSpeedChange = (e) => {
    this.setState({ animationSpeed: Number(e.target.value) });
  };

  animateSort(animations) {
    for (let i = 0; i < animations.length; i++) {
      const arrayBars = document.getElementsByClassName('array-bar');
      // Color change for comparison
      if (
        animations[i].length === 2 &&
        typeof animations[i][1] === 'number' &&
        typeof animations[i][0] === 'number'
      ) {
        // Height change for swap/move
        setTimeout(() => {
          const [barIdx, newHeight] = animations[i];
          if (arrayBars[barIdx]) {
            arrayBars[barIdx].style.height = `${newHeight}px`;
            const valueSpan = arrayBars[barIdx].querySelector('.bar-value');
            if (valueSpan) valueSpan.textContent = newHeight;
          }
        }, i * this.state.animationSpeed);
      } else if (
        animations[i].length === 2 &&
        typeof animations[i][0] === 'number' &&
        typeof animations[i][1] === 'number'
      ) {
        // Color change for comparison
        const [barOneIdx, barTwoIdx] = animations[i];
        const color = i % 2 === 0 ? SECONDARY_COLOR : PRIMARY_COLOR;
        setTimeout(() => {
          if (arrayBars[barOneIdx] && arrayBars[barTwoIdx]) {
            arrayBars[barOneIdx].style.backgroundColor = color;
            arrayBars[barTwoIdx].style.backgroundColor = color;
          }
        }, i * this.state.animationSpeed);
      }
    }
    // Update array in state after animation
    setTimeout(() => {
      const sortedArray = this.state.array.slice().sort((a, b) => a - b);
      this.setState({ array: sortedArray });
    }, animations.length * this.state.animationSpeed);
  }

  mergeSort() {
    const animations = getMergeSortAnimations(this.state.array.slice());
    this.animateSort(animations);
  }

  quickSort() {
    const animations = getQuickSortAnimations(this.state.array.slice());
    this.animateSort(animations);
  }

  heapSort() {
    const animations = getHeapSortAnimations(this.state.array.slice());
    this.animateSort(animations);
  }

  bubbleSort() {
    const animations = getBubbleSortAnimations(this.state.array.slice());
    this.animateSort(animations);
  }

  insertionSort() {
    const animations = getInsertionSortAnimations(this.state.array.slice());
    this.animateSort(animations);
  }

  selectionSort() {
    const animations = getSelectionSortAnimations(this.state.array.slice());
    this.animateSort(animations);
  }

  render() {
    const { array, arraySize, animationSpeed } = this.state;

    return (
      <div>
        <div className="navbar">
          <button className="nav-btn" onClick={() => this.resetArray()}>
            Generate New Array
          </button>
          <div className="slider-container">
            <span>Change Array Size & Sorting Speed</span>
            <input
              type="range"
              min={10}
              max={200}
              value={arraySize}
              onChange={this.handleArraySizeChange}
              className="slider"
            />
            <input
              type="range"
              min={1}
              max={100}
              value={animationSpeed}
              onChange={this.handleSpeedChange}
              className="slider"
              style={{ marginLeft: '10px' }}
            />
          </div>
          <button className="nav-btn" onClick={() => this.mergeSort()}>
            Merge Sort
          </button>
          <button className="nav-btn" onClick={() => this.quickSort()}>
            Quick Sort
          </button>
          <button className="nav-btn" onClick={() => this.heapSort()}>
            Heap Sort
          </button>
          <button className="nav-btn" onClick={() => this.bubbleSort()}>
            Bubble Sort
          </button>
          <button className="nav-btn" onClick={() => this.insertionSort()}>
            Insertion Sort
          </button>
          <button className="nav-btn" onClick={() => this.selectionSort()}>
            Selection Sort
          </button>
        </div>
        <div className="array-container">
          {array.map((value, idx) => (
            <div
              className="array-bar"
              key={idx}
              style={{
                backgroundColor: PRIMARY_COLOR,
                height: `${value}px`,
                width: `${Math.max(2, 600 / arraySize)}px`,
              }}
            >
              <span className="bar-value">{value}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
}

function randomIntFromInterval(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}