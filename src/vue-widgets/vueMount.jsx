import { useEffect, useRef } from 'react';
import { createApp } from 'vue';

export default function VueWidgetWrapper({ component, props = {} }) {
  const containerRef = useRef(null);
  const vueAppRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      vueAppRef.current = createApp(component, props);
      vueAppRef.current.mount(containerRef.current);
    }

    return () => {
      if (vueAppRef.current) {
        vueAppRef.current.unmount();
        vueAppRef.current = null;
      }
    };
  }, [component, props]);

  return <div ref={containerRef} className="vue-widget-mount-node" />;
}
