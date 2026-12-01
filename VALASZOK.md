1. A User a rendszer felhasználóit tárolja, akik be tudnak jelentkezni. A Customer a vásárlók adatait tárolja.
2. A User modellnél a defaultScope elrejti a jelszót lekérdezéskor, így biztonságosabb. A Customer nem tárol jelszót, ezért nincs rá szükség.
3.  Az adatbázis-kapcsolat nem fog megfelelően működni, mert nem lesz megadva a MySQL szerver címe.
4. Azért, mert a `findOrCreate` először megkeresi a rekordot. Ha már létezik, nem hozza létre újra.