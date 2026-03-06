import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventService } from '../../services/eventService';
import { Button } from 'primereact/button';
import { ProgressSpinner } from 'primereact/progressspinner';
import { Badge } from 'primereact/badge';
import './EventDetailPage.css';

const EventDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const data = await eventService.getEventById(id);
                setEvent(data);
            } catch (error) {
                console.error("Error fetching event details:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchEvent();
    }, [id]);

    if (loading) return <div className="loading-wrapper"><ProgressSpinner /></div>;
    if (!event) return <div className="error-state glass-card">Event not found.</div>;

    return (
        <div className="event-detail-container">
            <Button 
                icon="pi pi-arrow-left" 
                label="Back to Events" 
                className="p-button-text mb-4 back-btn" 
                onClick={() => navigate(-1)} 
            />
            
            <div className="detail-layout">
                <div className="detail-image-section">
                    <div className="detail-image-wrapper glass-card">
                        {event.imageUrl ? (
                            <img src={event.imageUrl} alt={event.title} className="detail-image" />
                        ) : (
                            <div className="detail-placeholder">
                                <i className="pi pi-image"></i>
                            </div>
                        )}
                    </div>
                </div>

                <div className="detail-info-section glass-card">
                    <Badge value={event.categoryName || 'General'} severity="info" className="mb-3" />
                    <h1 className="detail-title">{event.title}</h1>
                    
                    <div className="detail-meta">
                        <div className="meta-item">
                            <i className="pi pi-calendar"></i>
                            <div>
                                <span className="meta-label">Date & Time</span>
                                <span className="meta-value">{new Date(event.eventDate).toLocaleString()}</span>
                            </div>
                        </div>
                        <div className="meta-item">
                            <i className="pi pi-map-marker"></i>
                            <div>
                                <span className="meta-label">Location</span>
                                <span className="meta-value">{event.location}</span>
                            </div>
                        </div>
                        <div className="meta-item">
                            <i className="pi pi-users"></i>
                            <div>
                                <span className="meta-label">Capacity</span>
                                <span className="meta-value">{event.capacity} seats</span>
                            </div>
                        </div>
                    </div>

                    <div className="detail-description">
                        <h3>About this event</h3>
                        <p>{event.description}</p>
                    </div>

                    <div className="purchase-card glass-card">
                        <div className="price-tag">
                            <span className="label">Price per ticket</span>
                            <span className="value">${event.price}</span>
                        </div>
                        <Button label="Book Tickets Now" icon="pi pi-shopping-cart" className="w-full p-button-lg buy-btn" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetailPage;
