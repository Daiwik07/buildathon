
const Marketplace = () => {
    return (
        <>
            <section className="marketplace-hero">
                <div className="marketplace-hero-content">
                    <h1>Explore Authentic Indian Art</h1>
                    <p>Discover unique handcrafted treasures from talented local artists across India</p>
                </div>
            </section>

            <section className="product-section">
                <h2 className="section-title">Featured Artworks</h2>
                <div className="product-grid">
                    <div className="product-card" style={{"--i": "1"}} onClick={() => {}}>
                        <img src="https://images.unsplash.com/photo-1582691440115-7f417d130f1b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" alt="Madhubani Painting" className="product-img"/>
                        <div className="product-info">
                            <h3 className="product-title">Celestial Harmony</h3>
                            <p className="product-artist">By Meera Devi</p>
                            <p className="product-region"><i className="fas fa-map-marker-alt"></i> Madhubani, Bihar</p>
                            <p className="product-desc">A vibrant Madhubani painting depicting the cosmic dance of celestial beings.</p>
                            <p className="product-price">₹12,500</p>
                            <div className="product-actions">
                                <a href="#" className="product-btn" onClick={(e) => { e.preventDefault(); }}>View Details</a>
                                <button className="wishlist-btn"><i className="far fa-heart"></i></button>
                            </div>
                        </div>
                    </div>

                    <div className="product-card" style={{"--i": "2"}} onClick={() => {}}>
                        <img src="https://images.unsplash.com/photo-1582560475093-ba66accbc953?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" alt="Warli Art" className="product-img" />
                        <div className="product-info">
                            <h3 className="product-title">Village Celebration</h3>
                            <p className="product-artist">By Rajesh Vangad</p>
                            <p className="product-region"><i className="fas fa-map-marker-alt"></i> Warli, Maharashtra</p>
                            <p className="product-desc">Traditional Warli painting showcasing community celebration with distinctive tribal motifs.</p>
                            <p className="product-price">₹8,750</p>
                            <div className="product-actions">
                                <a href="#" className="product-btn" onClick={(e) => { e.preventDefault(); }}>View Details</a>
                                <button className="wishlist-btn"><i className="far fa-heart"></i></button>
                            </div>
                        </div>
                    </div>

                    <div className="product-card" style={{"--i": "3"}} onClick={() => {}}>
                        <img src="https://images.unsplash.com/photo-1604873882175-47e715c4e644?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" alt="Pattachitra" className="product-img"/>
                        <div className="product-info">
                            <h3 className="product-title">Divine Legends</h3>
                            <p className="product-artist">By Sudarshan Sahoo</p>
                            <p className="product-region"><i className="fas fa-map-marker-alt"></i> Puri, Odisha</p>
                            <p className="product-desc">Intricate Pattachitra scroll painting narrating mythological stories with rich colors.</p>
                            <p className="product-price">₹15,200</p>
                            <div className="product-actions">
                                <a href="#" className="product-btn" onClick={(e) => { e.preventDefault(); }}>View Details</a>
                                <button className="wishlist-btn"><i className="far fa-heart"></i></button>
                            </div>
                        </div>
                    </div>

                    <div className="product-card" style={{"--i": "4"}} onClick={() => {}}>
                        <img src="https://images.unsplash.com/photo-1605859465655-84c45e14a0af?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" alt="Gond Art" className="product-img"/>
                        <div className="product-info">
                            <h3 className="product-title">Forest Dreams</h3>
                            <p className="product-artist">By Jangarh Singh Shyam</p>
                            <p className="product-region"><i className="fas fa-map-marker-alt"></i> Gond, Madhya Pradesh</p>
                            <p className="product-desc">Vibrant Gond painting featuring intricate patterns and nature-inspired motifs.</p>
                            <p className="product-price">₹9,800</p>
                            <div className="product-actions">
                                <a href="#" className="product-btn" onClick={(e) => { e.preventDefault(); }}>View Details</a>
                                <button className="wishlist-btn"><i className="far fa-heart"></i></button>
                            </div>
                        </div>
                    </div>

                    <div className="product-card" style={{"--i": "5"}} onClick={() => {}}>
                        <img src="https://images.unsplash.com/photo-1605859465655-84c45e14a0af?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" alt="Kalamkari" className="product-img"/>
                        <div className="product-info">
                            <h3 className="product-title">Epic Tales</h3>
                            <p className="product-artist">By Lakshmi Rao</p>
                            <p className="product-region"><i className="fas fa-map-marker-alt"></i> Srikalahasti, Andhra Pradesh</p>
                            <p className="product-desc">Hand-painted Kalamkari textile art depicting scenes from ancient epics.</p>
                            <p className="product-price">₹18,500</p>
                            <div className="product-actions">
                                <a href="#" className="product-btn" onClick={(e) => { e.preventDefault(); }}>View Details</a>
                                <button className="wishlist-btn"><i className="far fa-heart"></i></button>
                            </div>
                        </div>
                    </div>

                    <div className="product-card" style={{"--i": "6"}} onClick={() => {}}>
                        <img src="https://images.unsplash.com/photo-1582691440115-7f417d130f1b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" alt="Tanjore Painting" className="product-img"/>
                        <div className="product-info">
                            <h3 className="product-title">Golden Divinity</h3>
                            <p className="product-artist">By Venkatesh Sharma</p>
                            <p className="product-region"><i className="fas fa-map-marker-alt"></i> Thanjavur, Tamil Nadu</p>
                            <p className="product-desc">Traditional Tanjore painting with gold leaf work and embedded gemstones.</p>
                            <p className="product-price">₹24,000</p>
                            <div className="product-actions">
                                <a href="#" className="product-btn" onClick={(e) => { e.preventDefault(); }}>View Details</a>
                                <button className="wishlist-btn"><i className="far fa-heart"></i></button>
                            </div>
                        </div>
                    </div>
                </div>

                
            </section>

            <div className="modal" id="product1-modal">
                <div className="modal-content">
                    <button className="modal-close"><i className="fas fa-times"></i></button>
                    <div className="modal-body">
                        <img src="https://images.unsplash.com/photo-1582691440115-7f417d130f1b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" alt="Madhubani Painting" className="modal-img"/>
                        <div className="modal-info">
                            <h2 className="modal-title">Celestial Harmony</h2>
                            <p className="modal-artist">By Meera Devi</p>
                            <p className="modal-region"><i className="fas fa-map-marker-alt"></i> Madhubani, Bihar</p>
                            <p className="modal-desc">A vibrant Madhubani painting depicting the cosmic dance of celestial beings, created using natural dyes on handmade paper. This piece showcases the traditional style of Madhubani art with intricate patterns and bold colors that tell stories from mythology and everyday life.</p>
                            <p className="modal-price">₹12,500</p>
                            <div className="modal-actions">
                                <div className="quantity-selector">
                                    <button className="quantity-btn minus">-</button>
                                    <input type="text" className="quantity-input" value="1" readOnly/>
                                    <button className="quantity-btn plus">+</button>
                                </div>
                                <button className="add-to-cart"><i className="fas fa-shopping-cart"></i> Add to Cart</button>
                            </div>
                            <div className="modal-details">
                                <div className="details-tabs">
                                    <button className="tab-btn active" data-tab="description">Description</button>
                                    <button className="tab-btn" data-tab="details">Details</button>
                                    <button className="tab-btn" data-tab="story">Folk Tale</button>
                                </div>
                                <div className="tab-content active" id="description-tab">
                                    <p>This exquisite Madhubani painting is handcrafted by Meera Devi, a master artist from Bihar. The artwork depicts celestial beings in a cosmic dance, symbolizing the harmony between heaven and earth. Created using traditional techniques passed down through generations, this piece features natural dyes on handmade paper.</p>
                                </div>
                                <div className="tab-content" id="details-tab">
                                    <p><strong>Dimensions:</strong> 24&quot; x 36&quot;</p>
                                    <p><strong>Medium:</strong> Natural dyes on handmade paper</p>
                                    <p><strong>Created:</strong> 2023</p>
                                    <p><strong>Authenticity:</strong> Includes certificate of authenticity</p>
                                    <p><strong>Shipping:</strong> Free shipping within India</p>
                                </div>
                                <div className="tab-content" id="story-tab">
                                    <p>According to local folklore, Madhubani art originated during the time of Ramayana when King Janaka commissioned artists to create paintings for his daughter Sita&apos;s wedding to Lord Rama. The women of the village decorated the walls of their homes with colorful paintings depicting the wedding ceremonies and celebrations. These paintings were believed to bring good luck and prosperity.</p>
                                    <p>This particular piece draws inspiration from the celestial wedding of Lord Shiva and Goddess Parvati, where all the gods and goddesses came together to celebrate their union.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Marketplace
