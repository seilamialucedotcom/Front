import React from 'react';
import { Filter } from 'lucide-react';
import styles from './Catalog.module.css';

export const FilterPanel = ({
  selectedBrands,
  setSelectedBrands,
  selectedUnitTypes,
  setSelectedUnitTypes,
  maxPrice,
  setMaxPrice,
  highestPrice,
  brands = [],
  unitTypes = []
}) => {
  const handleBrandChange = (brandId) => {
    setSelectedBrands(prev => 
      prev.includes(brandId) 
        ? prev.filter(id => id !== brandId) 
        : [...prev, brandId]
    );
  };

  const handleUnitChange = (unitId) => {
    setSelectedUnitTypes(prev => 
      prev.includes(unitId) 
        ? prev.filter(id => id !== unitId) 
        : [...prev, unitId]
    );
  };

  const handleClearAll = () => {
    setSelectedBrands([]);
    setSelectedUnitTypes([]);
    setMaxPrice(highestPrice);
  };

  const isFiltered = selectedBrands.length > 0 || selectedUnitTypes.length > 0 || maxPrice < highestPrice;

  return (
    <aside className={styles.filterPanel}>
      <div className={styles.filterHeader}>
        <span className={styles.filterTitle}>
          <Filter size={18} className={styles.logoIcon} />
          Filtros
        </span>
        {isFiltered && (
          <button className={styles.clearFiltersBtn} onClick={handleClearAll}>
            Limpiar todo
          </button>
        )}
      </div>

      {/* Filtro por Precio */}
      {highestPrice > 0 && (
        <div className={styles.filterSection}>
          <h4 className={styles.filterSectionTitle}>Precio Máximo</h4>
          <div className={styles.priceRangeContainer}>
            <input
              type="range"
              min="0"
              max={highestPrice}
              step="0.5"
              value={maxPrice}
              onChange={(e) => setMaxPrice(parseFloat(e.target.value))}
              className={styles.priceSlider}
            />
            <div className={styles.priceLabel}>
              <span>S/ 0.00</span>
              <span>S/ {maxPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}

      {/* Filtro por Marca Dinámico */}
      {brands.length > 0 && (
        <div className={styles.filterSection}>
          <h4 className={styles.filterSectionTitle}>Marcas</h4>
          <div className={styles.checkboxList}>
            {brands.map((brand) => (
              <label key={brand.id} className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkboxInput}
                  checked={selectedBrands.includes(brand.id)}
                  onChange={() => handleBrandChange(brand.id)}
                />
                <span>{brand.name}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Filtro por Tipo de Unidad Dinámico */}
      {unitTypes.length > 0 && (
        <div className={styles.filterSection}>
          <h4 className={styles.filterSectionTitle}>Unidad de Venta</h4>
          <div className={styles.checkboxList}>
            {unitTypes.map((unit) => (
              <label key={unit.id} className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkboxInput}
                  checked={selectedUnitTypes.includes(unit.id)}
                  onChange={() => handleUnitChange(unit.id)}
                />
                <span>
                  {unit.symbol === 'und' ? 'Unidad und' : 
                   unit.symbol === 'kg' ? 'Kilogramo kg' : 
                   unit.symbol === 'L' ? 'Litro L' : 'Paquete'}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
};
export default FilterPanel;
