import React, { useState } from 'react';
import { useCharacterStore, selectAllFinalScores } from '../../../stores/useCharacterStore.js';
import { Button } from '../../../components/common/Button.jsx';
import styles from './InventoryTab.module.css';

export function InventoryTab() {
  const inventory = useCharacterStore((s) => s.inventory);
  const currency = useCharacterStore((s) => s.currency);
  const setCurrency = useCharacterStore((s) => s.setCurrency);
  const addItem = useCharacterStore((s) => s.addItem);
  const removeItem = useCharacterStore((s) => s.removeItem);
  const scores = useCharacterStore(selectAllFinalScores);

  const [newItemName, setNewItemName] = useState('');
  const [newItemQty, setNewItemQty] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  // Carrying Capacity: STR score * 15
  const carryingCapacity = scores.str * 15;

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItemName.trim()) return;
    addItem({
      name: newItemName.trim(),
      quantity: Number(newItemQty) || 1,
      type: 'Adventuring Gear'
    });
    setNewItemName('');
    setNewItemQty(1);
  };

  const filteredItems = inventory.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={styles.container}>
      {/* Capacity & Stats */}
      <div className={styles.capacityBar}>
        <div className={styles.capItem}>
          <span className={styles.capLabel}>STRENGTH SCORE</span>
          <span className={styles.capValue}>{scores.str}</span>
        </div>
        <div className={styles.capItem}>
          <span className={styles.capLabel}>CARRYING CAPACITY</span>
          <span className={styles.capValue}>{carryingCapacity} lbs</span>
        </div>
        <div className={styles.capItem}>
          <span className={styles.capLabel}>PUSH / DRAG / LIFT</span>
          <span className={styles.capValue}>{carryingCapacity * 2} lbs</span>
        </div>
      </div>

      {/* Currency Row */}
      <div className={styles.currencyRow}>
        {['cp', 'sp', 'ep', 'gp', 'pp'].map((coin) => (
          <div key={coin} className={styles.coinBox}>
            <span className={`${styles.coinBadge} ${styles[coin]}`}>{coin.toUpperCase()}</span>
            <input
              type="number"
              min="0"
              className={styles.coinInput}
              value={currency[coin] ?? 0}
              onChange={(e) => setCurrency(coin, e.target.value)}
            />
          </div>
        ))}
      </div>

      {/* Search & Add Bar */}
      <div className={styles.actionBar}>
        <input
          type="text"
          className={styles.searchInput}
          placeholder="🔍 Filter inventory items..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <form onSubmit={handleAddItem} className={styles.addForm}>
          <input
            type="text"
            className={styles.addNameInput}
            placeholder="New item name..."
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
          />
          <input
            type="number"
            min="1"
            className={styles.addQtyInput}
            value={newItemQty}
            onChange={(e) => setNewItemQty(e.target.value)}
          />
          <Button variant="gold" size="sm" type="submit">+ Add</Button>
        </form>
      </div>

      {/* Items List */}
      <div className={styles.itemsList}>
        {filteredItems.length === 0 ? (
          <div className={styles.emptyNotice}>No equipment found. Add items above.</div>
        ) : (
          filteredItems.map((item) => (
            <div key={item.id} className={styles.itemRow}>
              <div className={styles.itemMain}>
                <span className={styles.itemQty}>x{item.quantity}</span>
                <span className={styles.itemName}>{item.name}</span>
                {item.type && <span className={styles.itemType}>{item.type}</span>}
              </div>
              <Button
                variant="danger"
                size="sm"
                onClick={() => removeItem(item.id)}
                title="Remove item"
              >
                ✕
              </Button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
