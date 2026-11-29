import React from 'react';
import { AlertTriangleIcon } from 'lucide-react';

interface Props {
  name: string;
  children: React.ReactNode;
}

interface State {
  error: Error | null;
}

/** Keeps one broken template from taking down the page; shows a clear brand-styled notice instead. */
export class TemplateBoundary extends React.Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidUpdate(prev: Props) {
    if (prev.children !== this.props.children && this.state.error) this.setState({ error: null });
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div role="alert" className="flex min-h-[200px] w-full flex-col items-center justify-center gap-2 bg-crierlight p-8 text-center">
        <AlertTriangleIcon className="h-6 w-6 text-crier" />
        <p className="font-tight font-bold text-ink">“{this.props.name}” couldn’t render with this story.</p>
        <p className="max-w-md font-mono text-xs text-stone">{this.state.error.message}</p>
      </div>);

  }
}