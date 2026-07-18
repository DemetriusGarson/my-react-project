import { useId } from 'react';

export default function OrderForm() {
  const fieldId = useId();

  const handleOrder = (formData: FormData) => {
    // для радиокнопок
    const delivery = formData.get('delivery') as string;
    console.log('Delivery:', delivery);
    // для чекбоксов
    const restrictions = formData.getAll('restrictions') as string[];
    console.log('Dietary restrictions:', restrictions);
    //для селектов
    const deliveryTime = formData.get('deliveryTime') as string;
    console.log('Preferred delivery time:', deliveryTime);
  };

  return (
    <form action={handleOrder}>
      <label htmlFor={`${fieldId}-username`}>Name</label>
      <input type="text" name="username" id={`${fieldId}-username`} />
      <label htmlFor={`${fieldId}-email`}>Email</label>
      <input type="email" name="email" id={`${fieldId}-email`} />

      {/* Радиокнопки */}
      <fieldset>
        <legend>Delivery method:</legend>

        <label>
          <input type="radio" name="delivery" value="pickup" defaultChecked />
          Pickup
        </label>
        <label>
          <input type="radio" name="delivery" value="courier" />
          Courier
        </label>
        <label>
          <input type="radio" name="delivery" value="drone" />
          Drone delivery
        </label>
      </fieldset>

      {/* Чекбоксы */}
      <fieldset>
        <legend>Dietary restrictions:</legend>
        <label>
          <input type="checkbox" name="restrictions" value="vegan" />
          Vegan
        </label>
        <label>
          <input type="checkbox" name="restrictions" value="gluten-free" />
          Gluten-free
        </label>
        <label>
          <input type="checkbox" name="restrictions" value="nut-free" />
          Nut-free
        </label>
      </fieldset>
      {/* селекты */}
      <label htmlFor={`${fieldId}-select`}>Preferred delivery time</label>
      <select name="deliveryTime" id={`${fieldId}-select`} defaultValue="">
        <option value="">-- Choose delivery time --</option>
        <option value="morning">Morning (8:00–12:00)</option>
        <option value="afternoon">Afternoon (12:00–16:00)</option>
        <option value="evening">Evening (16:00–20:00)</option>
      </select>
      <button type="submit">Place order</button>
    </form>
  );
}
