import { Component, type ReactNode } from "react";

type Props = { children: ReactNode; onExit: () => void };
/** Keep the room exit available if a simulator chunk or rendering fails. */
export class RoomErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <section
        role="alert"
        className="mx-auto max-w-xl my-12 border-[3px] border-black bg-surface p-6 sm:p-10 shadow-[6px_6px_0px_#000]"
      >
        <p className="font-mono text-xs text-accent uppercase tracking-widest">Case interrupted</p>
        <h2 className="font-display text-3xl mt-3">The exhibit could not load.</h2>
        <p className="mt-4 text-muted-foreground">
          Your previously saved progress is unchanged. Exit this room or reload the page to request
          the exhibit again.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={this.props.onExit}
            className="border-2 border-border px-4 py-3"
          >
            Exit to case file
          </button>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="bg-primary text-primary-foreground px-4 py-3"
          >
            Reload page
          </button>
        </div>
      </section>
    );
  }
}
