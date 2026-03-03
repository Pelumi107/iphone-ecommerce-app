import { createContext, useContext, useState, ReactNode } from 'react';

export interface LocationData {
    latitude: number;
    longitude: number;
    address?: string;
}

export interface CheckoutState {
    receiverName: string;
    receiverEmail: string;
    receiverPhone: string;
    receiverWhatsapp?: string;
    addressText: string;
    location: LocationData | null;
}

interface CheckoutContextType {
    state: CheckoutState;
    updateState: (updates: Partial<CheckoutState>) => void;
    setLocation: (location: LocationData) => void;
    reset: () => void;
}

const CheckoutContext = createContext<CheckoutContextType | null>(null);

export function useCheckout() {
    const context = useContext(CheckoutContext);
    if (!context) {
        throw new Error('useCheckout must be used within a CheckoutProvider');
    }
    return context;
}

export function CheckoutProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<CheckoutState>({
        receiverName: '',
        receiverEmail: '',
        receiverPhone: '',
        addressText: '',
        location: null,
    });

    const updateState = (updates: Partial<CheckoutState>) => {
        setState(prev => ({ ...prev, ...updates }));
    };

    const setLocation = (location: LocationData) => {
        setState(prev => ({ ...prev, location }));
    };

    const reset = () => {
        setState({
            receiverName: '',
            receiverEmail: '',
            receiverPhone: '',
            addressText: '',
            location: null,
        });
    };

    return (
        <CheckoutContext.Provider value={{ state, updateState, setLocation, reset }}>
            {children}
        </CheckoutContext.Provider>
    );
}
