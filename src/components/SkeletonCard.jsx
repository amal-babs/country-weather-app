const SkeletonCard = () => {
    return (
        <div className="card country-card position-relative overflow-hidden border bg-white shadow-sm rounded-4" aria-hidden="true">
            <div className="ratio ratio-4x3 bg-light placeholder-glow">
                <span className="placeholder w-100 h-100"></span>
            </div>
            <div className="card-body p-4">
                <h5 className="card-title placeholder-glow">
                    <span className="placeholder col-8 rounded"></span>
                </h5>
                <p className="card-text placeholder-glow mb-4">
                    <span className="placeholder col-6 rounded"></span>
                </p>
                <div className="d-flex justify-content-between pt-3 border-top placeholder-glow">
                    <span className="placeholder col-4 rounded"></span>
                    <span className="placeholder col-3 rounded"></span>
                </div>
            </div>
        </div>
    );
};

export default SkeletonCard;