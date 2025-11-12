#include <iostream>
#include <string>
#include <queue>
#include <iomanip>
using namespace std;

// Structure for Menu Item
struct MenuItem {
    int id;
    string name;
    int price;
    string category;
};

// Structure for Cart Item
struct CartItem {
    MenuItem item;
    int quantity;
};

// Structure for Order
struct Order {
    int orderId;
    string customerName;
    bool isVip;
    CartItem items[10];
    int itemCount;
    int totalAmount;
};

// Global Variables
MenuItem menu[8] = {
    {1, "Classic Burger", 299, "Main"},
    {2, "Cheese Pizza", 399, "Main"},
    {3, "Pasta Carbonara", 349, "Main"},
    {4, "Caesar Salad", 249, "Salad"},
    {5, "French Fries", 99, "Side"},
    {6, "Onion Rings", 149, "Side"},
    {7, "Soda", 49, "Drink"},
    {8, "Milkshake", 149, "Drink"}
};

queue<Order> normalQueue;  // Normal orders queue (FIFO)
queue<Order> vipQueue;     // VIP orders queue (FIFO - Priority)
queue<Order> kitchenQueue; // Kitchen processing queue
int orderCounter = 1;

// Function Prototypes
void displayMenu();
void createOrder();
void viewQueues();
void processOrder();
void displayOrder(Order order);
int calculateTotal(CartItem items[], int itemCount, bool isVip);

int main() {
    int choice;
    
    cout << "\n========================================\n";
    cout << "   FOOD ORDERING SYSTEM WITH DSA\n";
    cout << "========================================\n";
    
    do {
        cout << "\n--- MAIN MENU ---\n";
        cout << "1. View Menu\n";
        cout << "2. Create New Order\n";
        cout << "3. View Queue Status\n";
        cout << "4. Process Next Order (Kitchen)\n";
        cout << "5. Exit\n";
        cout << "Enter your choice: ";
        cin >> choice;
        
        switch(choice) {
            case 1:
                displayMenu();
                break;
            case 2:
                createOrder();
                break;
            case 3:
                viewQueues();
                break;
            case 4:
                processOrder();
                break;
            case 5:
                cout << "\nThank you for using Food Ordering System!\n";
                break;
            default:
                cout << "\nInvalid choice! Please try again.\n";
        }
    } while(choice != 5);
    
    return 0;
}

// Display Menu Items
void displayMenu() {
    cout << "\n========== MENU ==========\n";
    cout << left << setw(5) << "ID" << setw(20) << "Item" 
         << setw(12) << "Category" << "Price (Rs)\n";
    cout << "-------------------------------------------\n";
    
    for(int i = 0; i < 8; i++) {
        cout << left << setw(5) << menu[i].id 
             << setw(20) << menu[i].name
             << setw(12) << menu[i].category 
             << "Rs " << menu[i].price << "\n";
    }
}

// Create New Order
void createOrder() {
    Order newOrder;
    newOrder.orderId = orderCounter++;
    newOrder.itemCount = 0;
    
    cin.ignore();
    cout << "\nEnter customer name: ";
    getline(cin, newOrder.customerName);
    
    cout << "Is this a VIP order? (1=Yes, 0=No): ";
    cin >> newOrder.isVip;
    
    cout << "\n--- Add Items to Cart ---\n";
    displayMenu();
    
    char addMore = 'y';
    while((addMore == 'y' || addMore == 'Y') && newOrder.itemCount < 10) {
        int itemId, quantity;
        
        cout << "\nEnter item ID (1-8): ";
        cin >> itemId;
        
        // Clear input buffer to prevent infinite loop
        if(cin.fail()) {
            cin.clear();
            cin.ignore(10000, '\n');
            cout << "Invalid input! Please enter a number.\n";
            continue;
        }
        
        if(itemId < 1 || itemId > 8) {
            cout << "Invalid item ID! Please enter a number between 1 and 8.\n";
            continue;
        }
        
        cout << "Enter quantity: ";
        cin >> quantity;
        
        if(cin.fail() || quantity < 1) {
            cin.clear();
            cin.ignore(10000, '\n');
            cout << "Invalid quantity! Please enter a positive number.\n";
            continue;
        }
        
        // Add to cart
        newOrder.items[newOrder.itemCount].item = menu[itemId - 1];
        newOrder.items[newOrder.itemCount].quantity = quantity;
        newOrder.itemCount++;
        
        cout << "✓ Item added! Total items in cart: " << newOrder.itemCount << "\n";
        
        if(newOrder.itemCount >= 10) {
            cout << "Maximum items reached (10).\n";
            break;
        }
        
        cout << "Add more items? (y/n): ";
        cin >> addMore;
        cin.ignore(10000, '\n');  // Clear input buffer
        
    }
    
    // Calculate total
    newOrder.totalAmount = calculateTotal(newOrder.items, newOrder.itemCount, newOrder.isVip);
    
    // Add to appropriate queue (DSA Concept: Queue - FIFO)
    if(newOrder.isVip) {
        vipQueue.push(newOrder);
        cout << "\n*** VIP Order #" << newOrder.orderId << " added to VIP Queue! ***\n";
    } else {
        normalQueue.push(newOrder);
        cout << "\nOrder #" << newOrder.orderId << " added to Normal Queue!\n";
    }
    
    displayOrder(newOrder);
}

// Calculate Total Amount
int calculateTotal(CartItem items[], int itemCount, bool isVip) {
    int subtotal = 0;
    
    for(int i = 0; i < itemCount; i++) {
        subtotal += items[i].item.price * items[i].quantity;
    }
    
    // VIP surcharge 15%
    if(isVip) {
        subtotal += (subtotal * 15) / 100;
    }
    
    return subtotal;
}

// Display Order Details
void displayOrder(Order order) {
    cout << "\n========== ORDER DETAILS ==========\n";
    cout << "Order ID: #" << order.orderId << "\n";
    cout << "Customer: " << order.customerName << "\n";
    cout << "Type: " << (order.isVip ? "VIP (Priority)" : "Normal") << "\n";
    cout << "-----------------------------------\n";
    cout << "Items:\n";
    
    int subtotal = 0;
    for(int i = 0; i < order.itemCount; i++) {
        int itemTotal = order.items[i].item.price * order.items[i].quantity;
        cout << "  " << order.items[i].item.name 
             << " x" << order.items[i].quantity 
             << " = Rs " << itemTotal << "\n";
        subtotal += itemTotal;
    }
    
    cout << "-----------------------------------\n";
    cout << "Subtotal: Rs " << subtotal << "\n";
    
    if(order.isVip) {
        int surcharge = (subtotal * 15) / 100;
        cout << "VIP Service (15%): Rs " << surcharge << "\n";
    }
    
    cout << "TOTAL: Rs " << order.totalAmount << "\n";
    cout << "===================================\n";
}

// View Queue Status (DSA Concept: Queue visualization)
void viewQueues() {
    cout << "\n========== QUEUE STATUS ==========\n";
    cout << "VIP Queue Size: " << vipQueue.size() << " orders\n";
    cout << "Normal Queue Size: " << normalQueue.size() << " orders\n";
    cout << "Kitchen Queue Size: " << kitchenQueue.size() << " orders\n";
    cout << "==================================\n";
    
    if(vipQueue.empty() && normalQueue.empty() && kitchenQueue.empty()) {
        cout << "\nAll queues are empty!\n";
    }
}

// Process Next Order (DSA Concept: Dequeue operation)
void processOrder() {
    Order orderToProcess;
    bool hasOrder = false;
    
    // Priority: VIP Queue first, then Normal Queue
    if(!vipQueue.empty()) {
        orderToProcess = vipQueue.front();
        vipQueue.pop();
        hasOrder = true;
        cout << "\n*** Processing VIP Order ***\n";
    } 
    else if(!normalQueue.empty()) {
        orderToProcess = normalQueue.front();
        normalQueue.pop();
        hasOrder = true;
        cout << "\nProcessing Normal Order\n";
    }
    
    if(hasOrder) {
        // Move to kitchen queue
        kitchenQueue.push(orderToProcess);
        displayOrder(orderToProcess);
        cout << "\nOrder moved to Kitchen Queue for preparation!\n";
        
        // Simulate completion
        char complete;
        cout << "Mark as completed? (y/n): ";
        cin >> complete;
        
        if(complete == 'y' || complete == 'Y') {
            kitchenQueue.pop();
            cout << "\n*** Order #" << orderToProcess.orderId << " COMPLETED! ***\n";
        }
    } else {
        cout << "\nNo orders in queue to process!\n";
    }
}
