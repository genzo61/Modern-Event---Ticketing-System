import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventService } from '../../services/eventService';
import ticketService from '../../services/ticketService';
import { Button } from 'primereact/button';
import { ProgressSpinner } from 'primereact/progressspinner';
import { Badge } from 'primereact/badge';
import { Toast } from 'primereact/toast';
import './EventDetailPage.css';

const EventDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const toast = useRef(null);
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [purchasing, setPurchasing] = useState(false);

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

    const handleBuyTickets = async () => {
        const userStr = localStorage.getItem('user');
        if (!userStr) {
            toast.current.show({ severity: 'warn', summary: 'Login Required', detail: 'Please login to book tickets', life: 3000 });
            setTimeout(() => navigate('/login'), 2000);
            return;
        }

        const user = JSON.parse(userStr);
        setPurchasing(true);
        try {
            await ticketService.purchaseTickets(user.id, {
                eventId: event.id,
                quantity: 1
            });
            toast.current.show({ severity: 'success', summary: 'Success', detail: 'Tickets booked successfully!', life: 3000 });
        } catch (error) {
            toast.current.show({ severity: 'error', summary: 'Error', detail: 'Booking failed. Try again.', life: 3000 });
        } finally {
            setPurchasing(false);
        }
    };

    if (loading) return <div className="loading-wrapper"><ProgressSpinner /></div>;
    if (!event) return <div className="error-state glass-card">Event not found.</div>;

    return (
        <div className="event-detail-container">
            <Toast ref={toast} />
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
                        <Button 
                            label={purchasing ? "Processing..." : "Book Tickets Now"} 
                            icon={purchasing ? "pi pi-spin pi-spinner" : "pi pi-shopping-cart"} 
                            className="w-full p-button-lg buy-btn" 
                            onClick={handleBuyTickets}
                            disabled={purchasing}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetailPage;
