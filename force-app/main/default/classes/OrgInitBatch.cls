public class OrgInitBatch implements Database.Batchable<SObject> {
  public Database.QueryLocator start(Database.BatchableContext context) {
    return Database.getQueryLocator('SELECT Id FROM Organization');
  }
  public void execute(Database.BatchableContext context, List<SObject> scope) {
    insert new Account(Name = 'OrgInitBatch');
  }
  public void finish(Database.BatchableContext context) {
  }
}
