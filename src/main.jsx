import { createRoot } from 'react-dom/client';
import { MaxUI } from '@maxhub/max-ui';
import '@maxhub/max-ui/dist/styles.css'; // Подключаем стили MAX UI
import App from './App.jsx';

const Root = () => (
    <MaxUI>
        <App />
    </MaxUI>
);

createRoot(document.getElementById('root')).render(<Root />);