import React from 'react';

const How2Sign = () => {
    return (
        <section id="how2sign" style={{ padding: '80px 0', backgroundColor: '#f8f9fa' }}>
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-md-6">
                        <div className="block wow fadeInUp" data-wow-delay=".3s">
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', fontWeight: 'bold', color: '#333' }}>
                                How2Sign Dataset Integration
                            </h2>
                            <p align="justify" style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#555' }}>
                                Integrating the How2Sign dataset, a multimodal and multiview continuous American Sign Language (ASL) dataset. 
                                It consists of a parallel corpus of more than 80 hours of sign language videos and corresponding 
                                modalities including speech, English transcripts, and depth.
                            </p>
                            <p align="justify" style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#555' }}>
                                This integration allows our avatar to leverage large-scale multimodal data for more natural, 
                                continuous sign language animations.
                            </p>
                            <div className="mt-4">
                                <a className="btn btn-success btn-lg me-3" href="/how2sign/index.html" target="_blank" rel="noopener noreferrer">
                                    Open Gallery
                                </a>
                                <a className="btn btn-outline-secondary btn-lg" href="https://how2sign.github.io/" target="_blank" rel="noopener noreferrer">
                                    About Dataset
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 text-center">
                        <div className="block wow fadeInRight" data-wow-delay=".3s">
                            <img 
                                src="https://how2sign.github.io/images/teaser.png" 
                                alt="How2Sign Teaser" 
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

export default How2Sign;
