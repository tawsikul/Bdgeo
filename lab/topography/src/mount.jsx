import { createRoot } from 'react-dom/client';
import Topography from './Topography';

// Plain-JS helper so the React component can sit inside the (non-React) site.
// Usage: const stop = BdGeOTopography.mount(element, { color: '#4f7cff', ... });  stop() removes it.
window.BdGeOTopography = {
  mount(el, props = {}) {
    const root = createRoot(el);
    root.render(<Topography {...props} />);
    return () => root.unmount();
  }
};
