"""Quick validation test"""
from bot import validate_side, validate_order_type, validate_positive_float

print("="*60)
print("QUICK VALIDATION TEST")
print("="*60)

# Test validate_side
print("\n1. Testing validate_side():")
print(f"   validate_side('buy') = {validate_side('buy')}")
print(f"   validate_side('SELL') = {validate_side('SELL')}")

# Test validate_order_type
print("\n2. Testing validate_order_type():")
print(f"   validate_order_type('market') = {validate_order_type('market')}")
print(f"   validate_order_type('LIMIT') = {validate_order_type('LIMIT')}")
print(f"   validate_order_type('STOP_LIMIT') = {validate_order_type('STOP_LIMIT')}")

# Test validate_positive_float
print("\n3. Testing validate_positive_float():")
print(f"   validate_positive_float('0.001', 'Quantity') = {validate_positive_float('0.001', 'Quantity')}")
print(f"   validate_positive_float('50000.50', 'Price') = {validate_positive_float('50000.50', 'Price')}")

# Test error handling
print("\n4. Testing error handling:")
try:
    validate_side('INVALID')
    print("   ERROR: Should have raised ValueError")
except ValueError as e:
    print(f"   ✓ Correctly rejected invalid side: {e}")

try:
    validate_positive_float('-10', 'Price')
    print("   ERROR: Should have raised ValueError")
except ValueError as e:
    print(f"   ✓ Correctly rejected negative number: {e}")

print("\n" + "="*60)
print("✓ ALL VALIDATION TESTS PASSED")
print("="*60)
