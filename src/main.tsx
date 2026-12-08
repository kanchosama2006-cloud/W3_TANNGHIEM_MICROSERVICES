import ReactDOM from 'react-dom/client';
import {MotionConfig} from 'motion/react';
import {AppProvider} from './store';
import App from './App';
import './styles.css';
ReactDOM.createRoot(document.getElementById('root')!).render(<MotionConfig reducedMotion="user"><AppProvider><App/></AppProvider></MotionConfig>);
