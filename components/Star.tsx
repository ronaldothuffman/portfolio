export const Star = () => {
    return (
        <iframe 
            src="/Star.html"
            className="w-full h-screen border-none pointer-events-none"
            title="Star Animation"
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: -1
            }}
        />
    )
}