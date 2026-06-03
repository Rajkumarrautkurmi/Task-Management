import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Uncaught error:", error, errorInfo);
        this.setState({ errorInfo });
    }

    render() {
        if (this.state.hasError) {
            return (
                <div style={{
                    padding: '2rem',
                    textAlign: 'center',
                    color: '#333',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100vh',
                    fontFamily: 'sans-serif'
                }}>
                    <h1 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Oops! Something went wrong.</h1>
                    <p style={{ color: '#666', marginBottom: '2rem' }}>
                        We encountered an unexpected error. Please try reloading the app.
                    </p>
                    <button
                        onClick={() => window.location.reload()}
                        style={{
                            padding: '12px 24px',
                            backgroundColor: '#007bff',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            fontSize: '1rem',
                            cursor: 'pointer',
                            marginBottom: '1rem'
                        }}
                    >
                        Reload App
                    </button>
                    <details style={{ marginTop: '1rem', color: '#666', maxWidth: '80%', textAlign: 'left' }}>
                        <summary style={{ cursor: 'pointer', marginBottom: '0.5rem' }}>Show Error Details</summary>
                        <pre style={{
                            backgroundColor: '#f5f5f5',
                            padding: '1rem',
                            borderRadius: '4px',
                            overflowX: 'auto',
                            fontSize: '0.8rem'
                        }}>
                            {this.state.error && this.state.error.toString()}
                            <br />
                            {this.state.errorInfo && this.state.errorInfo.componentStack}
                        </pre>
                    </details>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
