import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
    return (
        <footer style={{
            backgroundColor: '#09090b',
            borderTop: ' 1px solid rgba(255,255,255,0.05)',
            padding: '40px 20px',
            marginTop: 'auto'
        }}>
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '20px'
            }} >

                <div>
                    <h3 style={{ color: '#f97316', marginBottom: '10px' }}>ShopNest</h3>
                    <p style={{ color: '#a1a1aa', fontSize: '0.9rem' }}>Premium E-commerce Platform</p>
                </div>

                <div style={{ display: 'flex', gap: '20px' }}>
                    <Link style={{ color: '#a1a1aa', fontSize: '0.9rem' }} to="/about">About</Link>
                    <Link style={{ color: '#a1a1aa', fontSize: '0.9rem' }} to="/contact">Contact</Link>
                    <Link style={{ color: '#a1a1aa', fontSize: '0.9rem' }} to="/privacy">Privacy Ploicy</Link>
                </div>

                <div style={{ color: '#a1a1aa', fontSize: '0.9rem' }}>
                    &copy; {new Date().getFullYear()} ShopNest. All rights reserved.
                </div>

            </div>

        </footer>

    )
}

export default Footer