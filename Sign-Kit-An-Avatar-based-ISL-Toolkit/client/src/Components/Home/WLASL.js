import React from 'react';

const WLASL = () => {
    return (
        <section id="wlasl" style={{ padding: '80px 0', backgroundColor: '#ffffff' }}>
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-md-6 order-md-2">
                        <div className="block wow fadeInUp" data-wow-delay=".3s">
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', fontWeight: 'bold', color: '#333' }}>
                                WLASL Dataset Integration
                            </h2>
                            <p align="justify" style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#555' }}>
                                Integrating the WLASL (Word-Level American Sign Language) dataset, a large-scale video dataset for Word-Level American Sign Language recognition.
                                It features over 2,000 words performed by more than 100 signers.
                            </p>
                            <p align="justify" style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#555' }}>
                                This integration enhances the toolkit's capability to reference and utilize standard ASL vocabulary for recognition and animation training.
                            </p>
                            <div className="mt-4">
                                <a className="btn btn-success btn-lg me-3" href="/WLASL/index.md" target="_blank" rel="noopener noreferrer">
                                    Documentation
                                </a>
                                <a className="btn btn-outline-secondary btn-lg" href="https://github.com/dxli94/WLASL" target="_blank" rel="noopener noreferrer">
                                    Official Repo
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 text-center order-md-1">
                        <div className="block wow fadeInLeft" data-wow-delay=".3s">
                            <img
                                src="https://dxli94.github.io/WLASL/images/samples.gif"
                                alt="WLASL Samples"
                                className="img-fluid rounded shadow"
                                style={{ maxWidth: '100%', height: 'auto' }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WLASL;
